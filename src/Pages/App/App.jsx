import { BrowserRouter } from "react-router-dom";
import { ShoppingCartProvider } from "@context/index";
import { AppRoutes } from "@babel/core";
import "../../App.css";
import { CheckoutSideMenu } from "@components/CheckoutSideMenu";
import { initializeLocalStorage } from "@utils/localStorageUtils";
import { Header } from "@components/Header/Header";

export const App = () => {
  initializeLocalStorage();
  return (
    <ShoppingCartProvider>
      <BrowserRouter>
        <Header />
        <AppRoutes />
        <CheckoutSideMenu />
      </BrowserRouter>
    </ShoppingCartProvider>
  );
};
