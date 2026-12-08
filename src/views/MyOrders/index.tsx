"use client";
import { useContext } from "react";
import { Layout } from "@components/Layout";
import { ShoppingCartContext } from "@context/index";
import { OrdersCard } from "@components/OrdersCard";
import Link from "next/link";


export const MyOrders = () => {
  const context = useContext(ShoppingCartContext);
  if (!context) return null;
  return (
    <Layout>
        <h6>Consulta tus pedidos recientes y su estado.</h6>
        {context.cartProducts?.map((order, index) => (
          <Link key={index} href={`/my-orders/${index}`}>
            <OrdersCard
              count={order.count}
              price={order.price}
              title={order.title}
            />
          </Link>
        ))}
      </Layout>
  );
};
