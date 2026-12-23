import React from "react";
import type { Metadata } from "next";
import "../index.css";
import "../App.css";
import { ShoppingCartProvider } from "@context/ShoppingCartProvider";
import { Header } from "@components/Header/Header";
import { LazyCheckoutSideMenu } from "@components/CheckoutSideMenu/LazyCheckoutSideMenu";

export const metadata: Metadata = {
  title: "Shopping Fashion",
  description: "Ecommerce donde podrás hacer tus compras online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <ShoppingCartProvider>
          <Header />
          <main className="flex flex-col mt-16 items-center gap-9">
            {children}
          </main>
          <LazyCheckoutSideMenu />
        </ShoppingCartProvider>
      </body>
    </html>
  );
}
