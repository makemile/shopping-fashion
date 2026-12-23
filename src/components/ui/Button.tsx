import React from "react";
import { ButtonProps } from "../../types/ButtonProps";

export const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  type,
  className,
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex items-center w-full btn-w h-11 text-white bg-black gap-1 rounded-md ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
