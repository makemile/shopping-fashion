import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductDetail } from "./ProductDetail";
import { ShoppingCartContext } from "../../context/ShoppingCartContext";


describe("ProductDetail", () => {
  const mockProduct = {
    title: "Zapatillas Running Pro",
    description: "Zapatillas ligeras para correr",
    category: { id: 2, name: "Shoes", image: "https://ejemplo.com" },
    images: ["https://ejemplo.com"],
  };
  it("muestra los detalles del producto cuando está abierto y permite cerrarlo", () => {
    const CloseProductDetail = vi.fn();
    render(
      <ShoppingCartContext.Provider
        value={
          {
            isProductDetailOpen: true,
            productToShow: mockProduct,
            CloseProductDetail,
          } as any
        }
      >
        <ProductDetail />
      </ShoppingCartContext.Provider>,
    );
    const backButton = screen.getByRole("button", { name: /back to shop/i });
    fireEvent.click(backButton);
    expect(CloseProductDetail).toHaveBeenCalledTimes(1);
  });
  it("oculta el panel cuando isProductDetailOpen es false", () => {
    render(
      <ShoppingCartContext.Provider
        value={
          {
            isProductDetailOpen: false,
            productToShow: {},
          } as any
        }
      >
        <ProductDetail />
      </ShoppingCartContext.Provider>,
    );
    expect(screen.getByRole("complementary")).toHaveClass("hidden");
  });
});
