import React, { useContext } from "react";
import { useRoutes } from "react-router-dom";
import { Home } from "@pages/Home";
import { MyAccount } from "@pages/MyAccount";
import { MyOrder } from "@pages/MyOrder";
import { MyOrders } from "@pages/MyOrders";
import { SignIn } from "@pages/SignIn/SignIn";
import { ShoppingCartContext } from "@context/index";


export const AppRoutes = () => {
  const context = useContext(ShoppingCartContext);
  if (!context) return null;
  let routes = useRoutes([
    {
      path: "/",
      element: <Home />,
    },
    { path: "/:category", element: <Home /> },
    {
      path: "/my-account",
      element: context.signOut ? <SignIn /> : <MyAccount />,
    },
    {
      path: "/my-order",
      element: context.signOut ? <SignIn /> : <MyOrder />,
    },
    {
      path: "/my-orders",
      element: context.signOut ? <SignIn /> : <MyOrders />,
    },
    {
      path: "/my-orders/last",
      element: context.signOut ? <SignIn /> : <MyOrder />,
    },
    {
      path: "/my-orders/:id",
      element: context.signOut ? <SignIn /> : <MyOrder />,
    },
    {
      path: "/sign-in",
      element: <SignIn />,
    },
  ]);
  return routes;
};
