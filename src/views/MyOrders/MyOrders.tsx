"use client";
import { useContext } from "react";

import Link from "next/link";
import { OrderCard } from "@components/OrderCard/OrderCard";
import { ShoppingCartContext } from "@context/ShoppingCartContext";


export const MyOrders = () => {
  const context = useContext(ShoppingCartContext);
  if (!context) return null;

  return (
    <>
      <h6>Consulta tus pedidos recientes y su estado.</h6>
      {context.order?.map((order: any, index: number) => (
        <Link key={index} href={`/my-orders/${index}`}>
          <OrderCard
            count={order.totalProducts}
            price={order.totalPrice}
            title={order.product?.[0]?.title ?? "Pedido"}
            images={order.images || order.image}
          />
        </Link>
      ))}
    </>
  );
};
