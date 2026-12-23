import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { usePathname } from "next/navigation";
import { NavItem } from "./NavItem";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/"),
}));

describe("NavItem", () => {
  it("renderiza el children y apunta a la ruta correcta", () => {
    render(<NavItem to="/clothes">clothes</NavItem>);
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/clothes");
  });

  it("aplica el activeStyle cuando la ruta coincide", () => {
    vi.mocked(usePathname).mockReturnValueOnce("/clothes");
    render(
      <NavItem to="/clothes" activeStyle="underline">
        Clothes
      </NavItem>,
    );
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).toHaveClass("underline");
  });

  it("aplica el activeStyle cuando no coincide", () => {
    vi.mocked(usePathname).mockReturnValueOnce("/");
    render(
      <NavItem to="/clothes" activeStyle="underline">
        Clothes
      </NavItem>,
    );
    const link = screen.getByRole("link", { name: /clothes/i });
    expect(link).not.toHaveClass("underline");
  });
});
