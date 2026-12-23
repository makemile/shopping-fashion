"use client";
import { useState, useContext } from "react";
import "./styles.css";
import Link from "next/link";

import { OrderCard } from "@components/OrderCard/OrderCard";
import { CloseCircle } from "@components/svg/CloseCircle";
import { ShoppingCartContext } from "@context/ShoppingCartContext";

export const CheckoutSideMenu = () => {
  const context = useContext(ShoppingCartContext);
  const [loading, setLoading] = useState(false);
  if (!context) return null;

  const HandleDelete = (id: number | string) => {
    const filterProducts = context.cartProducts.filter(
      (product) => product.id !== id,
    );
    context.setCartProducts(filterProducts);
    context.setCount(context.count - 1);
  };

  const HandleCheckout = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: context.cartProducts.map((p) => ({
            id: p?.id,
            title: p?.title,
            price: p?.price,
            images: p?.images?.[0],
            quantity: 1,
          })),
        }),
      });

      const data = await response.json();

      if (data.url) {
        localStorage.setItem(
          "pending_order",
          JSON.stringify(context.cartProducts),
        );
        window.location.href = data.url;
      }
    } catch (error) {
      console.warn("Error al procesar el pago:", error);
      setLoading(false);
    }
  };

  return (
    <aside
      className={`${
        context.isCheckoutSideMenuOpen ? "flex" : "hidden"
      } flex-col fixed right-2 top-24 border border-black rounded-lg bg-white checkout-side-menu z-20`}
    >
      <div className="flex justify-between items-center py-6 px-2 pl-6 pr-1.2">
        <h2 className="font-medium text-xl">My Orders</h2>
        <button
          type="button"
          aria-label="Close checkout menu"
          className="cursor-pointer"
          onClick={() => context.CloseCheckoutSideMenu()}
        >
          <CloseCircle className="text-xl cursor-pointer" fillColor="white" />
        </button>
      </div>
      <hr className="h-px my-2 bg-gray-200 border-0 dark:bg-gray-700" />
      <div className="overflow-y-auto flex-1">
        {context.cartProducts.map((product) => (
          <OrderCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            images={product.images?.[0] ?? ""}
            HandleDelete={HandleDelete}
          />
        ))}
      </div>
      <hr className="h-px my-2 bg-gray-200 border-0 dark:bg-gray-700" />
      <div className="px-2.5 py-1">
        <p className="flex justify-between">
          <span className="text-md font-semibold">Total</span>
          <span className="font-bold">
            $
            {context.cartProducts.reduce(
              (sum, item) => sum + Number(item.price),
              0,
            )}
          </span>
        </p>
      </div>
      <hr className="h-px my-2 bg-gray-200 border-0 dark:bg-gray-700" />
      {context.signOut ? (
        <Link href="/sign-in" className="flex justify-center p-4">
          <button className="bg-black text-md text-white rounded-md w-full h-11">
            Please Login
          </button>
        </Link>
      ) : (
        <div className="relative group flex flex-col py-3.5 px-2">
          {context.cartProducts.length === 0 && (
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30">
              El carrito está vacío
            </span>
          )}

          <Link
            href="/my-orders/last"
            className={`flex justify-center w-full ${context.cartProducts.length === 0 || loading ? "pointer-events-none" : ""}`}
          >
            <button
              disabled={context.cartProducts.length === 0 || loading}
              onClick={() => {
                void HandleCheckout();
              }}
              className={`text-md rounded-md w-full h-11 transition-all ${
                context.cartProducts.length === 0 || loading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-900"
              }`}
            >
              {loading ? (
                <div className="flex flex-col items-center justify-center leading-tight">
                  <svg
                    className="animate-spin h-5 w-5 text-white mb-1"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span className="text-[8px] font-bold">
                    El servidor está despertando, espera unos segundos...
                  </span>
                </div>
              ) : (
                <span className="text-md font-medium">Checkout</span>
              )}
            </button>
          </Link>
        </div>
      )}
    </aside>
  );
};
