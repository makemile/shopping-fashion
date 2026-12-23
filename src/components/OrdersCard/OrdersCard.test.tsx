import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MyOrders } from "./MyOrders";

describe("MyOrders", () => {
  it("Se muestra cantidad, titulo, precio", () => {
    render(<MyOrders count={1} price={"100"} title={"T-Short"} />);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Subtotal $100")).toBeInTheDocument();
    expect(screen.getByText("T-Short")).toBeInTheDocument();
  });
});
