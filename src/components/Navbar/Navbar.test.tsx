import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from ".";
import { ShoppingCartContext } from "@context/index";

const renderNavbar = ({
  signOut = false,
  openCheckoutSideMenu = vi.fn(),
} = {}) => {
  return render(
    <ShoppingCartContext.Provider
      value={
        {
          signOut,
          count: 1,
          setSignOut: vi.fn(),
          openCheckoutSideMenu,
        } as any
      }
    >
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    </ShoppingCartContext.Provider>,
  );
};

describe("Navbar", () => {
  it("muestra solo enlaces públicos cuando el usuario no ha iniciado sesión", () => {
    localStorage.setItem("sign-out", JSON.stringify(true));
    localStorage.setItem("account", JSON.stringify({}));

    renderNavbar({ signOut: true });

    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/clothes");
    expect(
      screen.queryByRole("link", { name: /my orders/i }),
    ).not.toBeInTheDocument();
  });
  it("muestra el correo y enlaces privados cuando el usuario inició sesión", () => {
    localStorage.setItem("account", JSON.stringify({ email: "ana@test.com" }));
    localStorage.setItem("sign-out", JSON.stringify(false));

    renderNavbar({ signOut: false });
    const link = screen.getByRole("link", { name: /my orders/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/my-orders");
    expect(screen.getByText("ana@test.com")).toBeInTheDocument();
  });
  it("Cuando el usuario hace clic en el carrito, se abre el menú lateral del carrito", () => {
    const openCheckoutSideMenu = vi.fn();
    renderNavbar({ openCheckoutSideMenu });
    const cartButton = screen.getByRole("button", {
      name: /open shopping cart/i,
    });

    expect(cartButton).toBeInTheDocument();
    fireEvent.click(cartButton);
    expect(openCheckoutSideMenu).toHaveBeenCalledTimes(1);
  });
});
