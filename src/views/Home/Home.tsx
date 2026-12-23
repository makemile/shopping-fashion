"use client";
import dynamic from "next/dynamic";
import { useContext, useEffect } from "react";
import "../../App.css";
import { CardUI } from "@components/CardProduct/CardUI";
import { InputForm } from "@components/ui/InputForm";
import { CardSkeleton } from "@helper/Skeleton";
import { HomeProps } from "@app-types/dataTypes";
import { ShoppingCartContext } from "@context/ShoppingCartContext";


const ProductDetail = dynamic(
  () =>
    import("@components/ProductDetail/ProductDetail").then(
      (mod) => mod.ProductDetail,
    ),
  { ssr: false },
);

export const Home = ({
  initialProducts = [],
  category,
}: Readonly<HomeProps>) => {
  const context = useContext(ShoppingCartContext);

  useEffect(() => {
    if (context && initialProducts.length > 0 && context.data.length === 0) {
      context.setData(initialProducts);
    }
  }, [initialProducts, context]);

  if (!context) return null;

  const showProduct = (productDetail: any) => {
    context.openProductDetail();
    context.setProductToShow(productDetail);
  };

  const products =
    context.filterItem.length > 0 || context.debouncedSearch.length > 0
      ? context.filterItem
      : initialProducts;

  const renderView = () => {
    if (context.loading && initialProducts.length === 0) {
      return [...Array(6)].map((_, index) => (
        <CardSkeleton key={`skeleton-${index}`} />
      ));
    }
    if (category !== undefined) {
      const filtered = products?.filter((item) =>
        item.category.name.toLowerCase().includes(category.toLowerCase()),
      );

      if (filtered?.length) {
        return filtered.map((item) => (
          <CardUI
            key={item.id}
            id={item.id}
            title={item.title}
            images={item.images?.[0] ?? ""}
            category={item.category?.name ?? "General"}
            price={item.price}
            showProduct={showProduct}
            item={item}
          />
        ));
      } else {
        return <div>There are nothing to see</div>;
      }
    } else {
      return products?.map((item) => (
        <CardUI
          key={item.id}
          id={item.id}
          title={item.title}
          images={item.images?.[0] ?? ""}
          category={item.category?.name ?? "General"}
          price={item.price}
          showProduct={showProduct}
          item={item}
        />
      ));
    }
  };

  return (
    <>
      <div className="gap-4">
        <InputForm
          type="search"
          label="Search Product"
          placeholder="Search product Favorite"
          className="rounded-3xl w-72 md:w-96 h-10 text-center border border-slate-600 focus:outline-none"
          onChange={(e) => context.setSearch(e.target.value)}
          value={context.debouncedSearch}
          id={""}
        />
      </div>
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 w-auto max-w-screen-lg lg:grid-cols-3 items-center">
          {renderView()}
        </div>
        {context.isProductDetailOpen && <ProductDetail />}
      </>
    </>
  );
};
