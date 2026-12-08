"use client";
import React, { useState, useEffect, useMemo, ReactNode } from "react";
import { useDebounce } from "@hooks/index";
import { initializeLocalStorage } from "@utils/localStorageUtils";
import { ContextType } from "@app-types/context";
import { fetchProducts } from "@components/service/apiService";
import { Data, Product } from "@app-types/dataTypes";

export const ShoppingCartContext = React.createContext<ContextType | undefined>(
  undefined,
);

export const ShoppingCartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [cartProducts, setCartProducts] = useState<Product[]>([]);
  const [count, setCount] = useState<number>(0);

  const [account, setAccount] = useState({});
  const [signOut, setSignOut] = useState(false);

  const [isProductDetailOpen, setIsProductDetailOpen] = useState(false);
  const [productToShow, setProductToShow] = useState({});
  const [order, setOrder] = useState<any>([]);
  const [data, setData] = useState<Data[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isCheckoutSideMenuOpen, setIsCheckoutSideMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filterItem, setFilterItem] = useState<Data[]>([]);
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    initializeLocalStorage();
  }, []);

  useEffect(() => {
    if (debouncedSearch?.length > 0) {
      setFilterItem(
        data?.filter((item) =>
          item.category.name
            .toLowerCase()
            .includes(debouncedSearch.toLowerCase()),
        ),
      );
    } else {
      setFilterItem(data);
    }
  }, [data, debouncedSearch]);

  useEffect(() => {
    async function fetchAPI() {
      setLoading(true);
      try {
        const response = await fetchProducts();
        setData(response);
      } catch (error) {
        console.error(error);
      } finally {
        console.info("finally");
        setLoading(false);
      }
    }
    void fetchAPI();
  }, []);

  const openProductDetail = () => setIsProductDetailOpen(true);
  const CloseProductDetail = () => setIsProductDetailOpen(false);
  const openCheckoutSideMenu = () => setIsCheckoutSideMenuOpen(true);
  const CloseCheckoutSideMenu = () => setIsCheckoutSideMenuOpen(false);
  const contextValue = useMemo(
    () => ({
      count,
      setCount,
      openProductDetail,
      CloseProductDetail,
      isProductDetailOpen,
      productToShow,
      setProductToShow,
      cartProducts,
      setCartProducts,
      isCheckoutSideMenuOpen,
      openCheckoutSideMenu,
      CloseCheckoutSideMenu,
      order,
      setOrder,
      data,
      setData,
      setItems: setData,
      loading,
      setLoading,
      search,
      setSearch,
      filterItem,
      setFilterItem,
      debouncedSearch,
      account,
      setAccount,
      signOut,
      setSignOut,
    }),
    [
      count,
      isProductDetailOpen,
      productToShow,
      cartProducts,
      isCheckoutSideMenuOpen,
      order,
      data,
      loading,
      search,
      filterItem,
      debouncedSearch,
      account,
      signOut,
    ],
  );
  return (
    <ShoppingCartContext.Provider value={contextValue}>
      {children}
    </ShoppingCartContext.Provider>
  );
};
