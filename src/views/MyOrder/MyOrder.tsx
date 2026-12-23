"use client";
import { useContext, useEffect } from "react";
import { ArrowLeft } from "@components/svg/ArrowLeft";

import Link from "next/link";
import { OrdersCardProps } from "@app-types/dataTypes";
import { OrderCard } from "@components/OrderCard/OrderCard";
import { ShoppingCartContext } from "@context/ShoppingCartContext";


export const MyOrder = ({
  id = "last",
  isSuccess = false,
}: Readonly<OrdersCardProps>) => {
  const context = useContext(ShoppingCartContext);

  useEffect(() => {
    if (!context || !isSuccess) return;

    const rawPending = localStorage.getItem("pending_order");
    if (rawPending) {
      const products = JSON.parse(rawPending);
      const newOrder = {
        date: new Date().toLocaleDateString(),
        product: products,
        totalProducts: products.length,
        totalPrice: products.reduce(
          (sum: number, item: { price: number }) => sum + Number(item.price),
          0,
        ),
      };

      context.setOrder((prev: any) => [...(prev ?? []), newOrder]);
      context.setCartProducts([]);
      context.setCount(0);
      localStorage.removeItem("pending_order");
    }
  }, [isSuccess, context]);

  if (!context) return null;

  const orderIndex =
    id === "last" ? (context.order?.length ?? 1) - 1 : Number(id);

  return (
    <>
      <div className="flex justify-between items-start max-w-full gap-2">
        <Link href="/my-orders" className="cursor-pointer">
          <ArrowLeft fillcolor="transparent" />
        </Link>
        <div>
          <h3 className="text-2xl">Your Orders</h3>

          <p>
            Check the status of recent orders, manage returns, and discover
            similar products.
          </p>
        </div>
      </div>
      <div className="flex flex-col max-w-full">
        {context.order?.[orderIndex]?.product?.map((product: any) => (
          <OrderCard
            key={product.id}
            title={product.title}
            price={product.price}
            images={product.images?.[0]}
            count={product.count || 0}
          />
        ))}
      </div>
    </>
  );
};
