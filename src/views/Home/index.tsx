"use client";
import { useContext } from "react";
import { useParams } from "next/navigation";
import "../../App.css";
import { CardUI } from "@components/CardProduct/CardUI";
import { Layout } from "@components/Layout";
import { ProductDetail } from "@components/ProductDetail";
import { ShoppingCartContext } from "@context/index";
import { InputForm } from "@components/ui/InputForm";
import { CardSkeleton } from "@helper/Skeleton";

export const Home = () => {
  const context = useContext(ShoppingCartContext);
  if (!context) return null;

  const params = useParams();
  const category =
    typeof params?.category === "string" ? params.category : undefined;

  const showProduct = (productDetail: any) => {
    context.openProductDetail();
    context.setProductToShow(productDetail);
  };

  const renderView = () => {
    if (context.loading) {
      return [...Array(6)].map((_, index) => (
        <CardSkeleton key={`skeleton-${index}`} />
      ));
    }
    if (category !== undefined) {
      const filtered = context.filterItem?.filter((item) =>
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
      return context.filterItem?.map((item) => (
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
    <Layout>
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
        <ProductDetail />
      </>
    </Layout>
  );
};
