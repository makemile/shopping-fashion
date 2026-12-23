"use client";
import { useContext } from "react";
import dynamic from "next/dynamic";
import { ShoppingCartContext } from "@context/ShoppingCartContext";

const CheckoutSideMenu = dynamic(
  () =>
    import("./CheckoutSideMenu").then((mod) => mod.CheckoutSideMenu),
  { ssr: false },
);

export const LazyCheckoutSideMenu = () => {
  const context = useContext(ShoppingCartContext);
  if (!context?.isCheckoutSideMenuOpen) return null;

  return <CheckoutSideMenu />;
};
