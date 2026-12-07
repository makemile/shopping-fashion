import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NavItem } from "./NavItem";

describe("NavItem", () => {
  it("renderiza el children y apunta a la ruta correcta", () => {
    render(<NavItem to="/clothes">clothes</NavItem>);
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/clothes");
  });
  it("aplica el activeStyle cuando la ruta coincide", () => {
    render(
      <NavItem to="/clothes" activeStyle="underline">
        Clothes
      </NavItem>,
    );
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).toHaveClass("underline");
  });
  it("aplica el activeStyle cuando no coincide coincide", () => {
    render(
      <NavItem to="/clothes" activeStyle="underline">
        Clothes
      </NavItem>,
    );
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).not.toHaveClass("underline");
  });
});
