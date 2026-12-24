import { RegisterOptions } from "react-hook-form";
import { SignInFormValues } from "@app-types/dataTypes";

export const SIGN_IN_RULES: Record<
  keyof SignInFormValues,
  RegisterOptions<SignInFormValues>
> = {
  name: {
    required: "El nombre es obligatorio",
    minLength: { value: 2, message: "Mínimo 2 caracteres" },
  },
  email: {
    required: "El correo electrónico es obligatorio",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Formato de correo inválido",
    },
  },
  password: {
    required: "La contraseña es obligatoria",
    minLength: { value: 6, message: "Debe tener al menos 6 caracteres" },
  },
};
