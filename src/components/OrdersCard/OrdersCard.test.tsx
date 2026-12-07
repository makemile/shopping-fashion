import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OrdersCard } from ".";

describe("OrdersCard", () => {
  it("Se muestra cantidad, titulo, precio", () => {
    render(<OrdersCard count={1} price={"100"} title={"T-Short"} />);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Subtotal $100")).toBeInTheDocument();
    expect(screen.getByText("T-Short")).toBeInTheDocument();
  });
});
