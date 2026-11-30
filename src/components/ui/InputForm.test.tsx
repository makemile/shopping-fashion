import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { InputForm } from "./InputForm";

describe("InputForm", () => {
  it("renderiza el label correctamente asociado al input", () => {
    render(
      <InputForm
        label="Correo electrónico"
        id="email-input"
        placeholder="ejemplo@gmail.com"
      />,
    );
    const input = screen.getByLabelText(/correo electrónico/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("placeholder", "ejemplo@gmail.com");
  });

  it("permite escribir al usuario y dispara onChange (modo buscador o controlado)", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <InputForm label="Buscar producto" id="search" onChange={handleChange} />,
    );
    const input = screen.getByLabelText(/buscar producto/i);
    await user.type(input, "Camisa");
    expect(input).toHaveValue("Camisa");
    expect(handleChange).toHaveBeenCalledTimes(6);
  });
  it("reenvía correctamente la ref al elemento input (compatibilidad con react-hook-form)", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    render(
      <InputForm
        ref={inputRef}
        label="Contraseña"
        id="password"
        type="password"
      />,
    );
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(inputRef.current?.id).toBe("password");
  });
});
