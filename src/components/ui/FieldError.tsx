import { FieldError as RHFFieldError } from "react-hook-form";

interface FieldErrorProps {
  error?: RHFFieldError | string;
}

export const FieldError = ({ error }: Readonly<FieldErrorProps>) => {
  const message = typeof error === "string" ? error : error?.message;

  if (!message) return null;

  return (
    <p role="alert" className="text-xs text-red-600 mt-1">
      {message}
    </p>
  );
};
