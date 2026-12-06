import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Layout } from ".";
import React from "react";

describe("Layout", () => {
  it("muestra el contenido (children) que recibe", () => {
    render(<Layout>Hola Mundo</Layout>);
    expect(screen.getByText("Hola Mundo")).toBeInTheDocument();
  });
  it("renderiza varios elementos hijos", () => {
    render(
      <Layout>
        <h1>Título</h1>
        <button>Enviar</button>
      </Layout>,
    );
    expect(screen.getByRole("heading", { name: /título/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /enviar/i })).toBeInTheDocument();
  });
});
