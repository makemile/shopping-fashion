"use client";
import { useContext } from "react";
import { useParams } from "next/navigation";
import { Layout } from "@components/Layout";
import { ArrowLeft } from "@components/svg/ArrowLeft";
import { ShoppingCartContext } from "@context/index";
import { OrderCard } from "@components/OrderCard";
import Link from "next/link";

export const MyOrder = () => {
  const context = useContext(ShoppingCartContext);
  const params = useParams();

  if (!context) return null;

  const rawId = typeof params?.id === "string" ? params.id : "last";
  const orderIndex =
    rawId === "last" ? (context.order?.length ?? 1) - 1 : Number(rawId);

  return (
    <Layout>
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
          />
        ))}
      </div>
    </Layout>
  );
};
