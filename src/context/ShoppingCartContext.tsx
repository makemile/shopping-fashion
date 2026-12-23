import React from "react";
import { ContextType } from "../types/context";

export const ShoppingCartContext = React.createContext<ContextType | undefined>(
  undefined,
);