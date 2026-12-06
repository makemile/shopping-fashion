import { describe, it, expect, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { render, screen } from "../../test/test-utils";
import { CardUI } from "./CardUI";
import React from "react";

describe("CardUI (Integración con ShoppingCartContext)", () => {
  const mockProduct = {
    id: 101,
    title: "Zapatillas Running Pro",
    price: 89,
    description: "Zapatillas ligeras para correr",
    category: { id: 2, name: "Shoes", image: "https://ejemplo.com" },
    images: ["https://ejemplo.com"],
  };

  it('muestra la información del producto y el botón "Add To Cart" inicialmente', () => {
    render(
      <CardUI
        id={mockProduct.id}
        title={mockProduct.title}
        images={mockProduct.images[0]}
        category={mockProduct.category.name}
        price={mockProduct.price}
        item={mockProduct}
        showProduct={vi.fn()}
      />,
    );

    expect(screen.getByText("Zapatillas Running Pro")).toBeInTheDocument();
    expect(screen.getByText("Shoes")).toBeInTheDocument();
    expect(screen.getByText("$89")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /add to cart/i }),
    ).toBeInTheDocument();
  });

  it('cambia el botón a "Added To Cart" cuando el usuario agrega el producto al carrito', async () => {
    const user = userEvent.setup();
    const showProductMock = vi.fn();

    render(
      <CardUI
        id={mockProduct.id}
        title={mockProduct.title}
        images={mockProduct.images[0]}
        category={mockProduct.category.name}
        price={mockProduct.price}
        item={mockProduct}
        showProduct={showProductMock}
      />,
    );

    const addButton = screen.getByRole("button", { name: /add to cart/i });
    await user.click(addButton);

    expect(
      screen.getByRole("button", { name: /added to cart/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /^add to cart$/i }),
    ).not.toBeInTheDocument();

    expect(showProductMock).not.toHaveBeenCalled();
  });

  it("abre el detalle del producto (showProduct) cuando el usuario hace clic en la tarjeta", async () => {
    const user = userEvent.setup();
    const showProductMock = vi.fn();

    render(
      <CardUI
        id={mockProduct.id}
        title={mockProduct.title}
        images={mockProduct.images[0]}
        category={mockProduct.category.name}
        price={mockProduct.price}
        item={mockProduct}
        showProduct={showProductMock}
      />,
    );

    await user.click(screen.getByText("Zapatillas Running Pro"));

    expect(showProductMock).toHaveBeenCalledTimes(1);
    expect(showProductMock).toHaveBeenCalledWith(mockProduct);
  });
});
