import React from "react";
import { currentDate } from "@utils/index";
import { Calendar } from "@components/svg/Calendar";
import { ShoppingBag } from "@components/svg/ShoppingBag";
import { OrdersCardProps } from "@app-types/dataTypes";

export const MyOrders = ({
  count,
  price,
  title,
}: Readonly<OrdersCardProps>) => {
  return (
    <div className="flex items-center px-12 py-3 border justify-center border-grey rounded-lg w-full h-auto">
      <div className="flex justify-between w-full h-auto">
        <div className="flex flex-col items-start gap-1">
          <span className="font-light flex gap-1">Orden #8821</span>
          <span className="font-light flex gap-1">
            <Calendar fillcolor="transparent" />
            {currentDate()}
          </span>
          <span className="font-light flex gap-1">
            <ShoppingBag fillColor="white" />
            {count}
          </span>
          <span className="font-light flex gap-1">{title}</span>
          <span className="font-medium text-lg">Subtotal ${price}</span>
          <span className="font-light flex gap-1">
            Método: Tarjeta de Crédito (Stripe)
          </span>
        </div>
        <span className="font-medium text-lg">Confirmado</span>
      </div>
    </div>
  );
};
