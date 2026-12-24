import React, { useContext } from "react";
import "./styles.css";
import { ArrowLeft } from "@components/svg/ArrowLeft";
import { ShoppingCartContext } from "@context/ShoppingCartContext";
import { SafeImage } from "@components/ui/SafeImage";

export const ProductDetail = () => {
  const context = useContext(ShoppingCartContext);
  if (!context) return null;
  return (
    <aside
      className={`${
        context.isProductDetailOpen ? "flex" : "hidden"
      } w-[70%] md:w-[40%] min-w-[200px] z-40 items-center md:items-start flex-col fixed top-32 border rounded-lg bg-white place-content-evenly gap-4 py-4`}
    >
      <div className="flex justify-start items-center px-10">
        <button
          className="cursor-pointer flex gap-1 items-center"
          onClick={() => context.CloseProductDetail()}
        >
          <ArrowLeft fillcolor="transparent" />
          <span className="font-semibold text-ms font-sans">BACK TO SHOP</span>
        </button>
      </div>
      <div className="content-detail">
        <figure className="flex grid-flow-col place-content-evenly">
          {context.productToShow.images && (
            <SafeImage
              src={context.productToShow.images?.[0]}
              alt={context.productToShow.title}
              width={280}
              height={280}
              className="h-full rounded-lg object-cover"
              preload
            />
          )}

          <figcaption className="w-48 row-auto">
            <h1 className="font-semibold text-lg font-sans">
              {context.productToShow.title}
            </h1>
            <h5 className="text-lg font-medium py-4">
              ${context.productToShow.price}
            </h5>
            {context.productToShow.category && (
              <h5 className="text-sm font-medium py-4 font-sans">
                Category: {context.productToShow.category.name}
              </h5>
            )}
          </figcaption>
        </figure>
      </div>
      <article className="text-wrap py-1 md:px-12 px-8">
        <h3 className="font-medium">DESCRIPTION</h3>
        <p className="font-sans text-sm">{context.productToShow.description}</p>
      </article>
    </aside>
  );
};
