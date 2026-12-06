import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NavItem } from "./NavItem";
import { MemoryRouter } from "react-router-dom";

describe("NavItem", () => {
  it("renderiza el children y apunta a la ruta correcta", () => {
    render(
      <MemoryRouter>
        <NavItem to="/clothes">clothes</NavItem>
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/clothes");
  });
  it("aplica el activeStyle cuando la ruta coincide", () => {
    render(
      <MemoryRouter initialEntries={["/clothes"]}>
        <NavItem to="/clothes" activeStyle="underline">
          Clothes
        </NavItem>
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).toHaveClass("underline");

  });
    it("aplica el activeStyle cuando no coincide coincide", () => {
    render(
      <MemoryRouter initialEntries={["/shoes"]}>
        <NavItem to="/clothes" activeStyle="underline">
          Clothes
        </NavItem>
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).not.toHaveClass("underline");
  });
});
