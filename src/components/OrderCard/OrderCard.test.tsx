import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { OrderCard } from "./index";

describe("OrderCard", () => {
  const mockProduct = {
    id: 42,
    title: "Chaqueta de Cuero Negra",
    images: "https://ejemplo.com",
    price: 120,
  };

  it("renderiza correctamente el título, precio e imagen del producto", () => {
    // 1. Arrange (Preparar)
    render(<OrderCard {...mockProduct} />);

    // 2. Assert (Verificar usando selectores de usuario)
    expect(screen.getByText("Chaqueta de Cuero Negra")).toBeInTheDocument();
    expect(screen.getByText("120")).toBeInTheDocument();

    const image = screen.getByRole("img", { name: /chaqueta de cuero negra/i });
    expect(image).toHaveAttribute("src", mockProduct.images);
  });

  it("no muestra el botón de eliminar cuando no se proporciona HandleDelete", () => {
    render(<OrderCard {...mockProduct} />);

    // Usamos queryByRole (en vez de getByRole) porque esperamos que NO exista.
    // getByRole lanzaría un error inmediato si no lo encuentra; queryByRole devuelve null.
    const deleteButton = screen.queryByRole("button", { name: /eliminar/i });
    expect(deleteButton).not.toBeInTheDocument();
  });

  it("muestra el botón de eliminar y ejecuta HandleDelete con el id correcto al hacer clic", async () => {
    const user = userEvent.setup();
    // Aquí sí usamos vi.fn() porque HandleDelete es una prop externa (contrato del componente)
    const handleDeleteMock = vi.fn();

    render(<OrderCard {...mockProduct} HandleDelete={handleDeleteMock} />);

    // Act (Actuar como usuario)
    const deleteButton = screen.getByRole("button", {
      name: /eliminar chaqueta de cuero negra/i,
    });
    await user.click(deleteButton);

    // Assert
    expect(handleDeleteMock).toHaveBeenCalledTimes(1);
    expect(handleDeleteMock).toHaveBeenCalledWith(42);
  });
});
