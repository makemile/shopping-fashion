import React, { useContext } from "react";
import { defaultImages } from "@images/default";
import { CheckCircle } from "@components/svg/CheckCircle";
import { FavoriteProduct } from "@components/svg/FavoriteProduct";
import { PlusCircle } from "@components/svg/PlusCircle";
import { Button } from "@components/ui/Button";

import { CardUIProps, Product } from "../../types/dataTypes";
import { ShoppingCartContext } from "@context/ShoppingCartContext";
import { useHydrated } from "@hooks/useHydrated";

export const CardUI: React.FC<CardUIProps> = ({
  title,
  images,
  category,
  price,
  showProduct,
  item,
  id,
}) => {
  const context = useContext(ShoppingCartContext);
const isHydrated = useHydrated();
  if (!context) {
    throw new Error("ShoppingCartContext is not available");
  }

  const { cartProducts } = context;

  const addProductsToCart = (
    event: React.MouseEvent<HTMLButtonElement>,
    productData: Product,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    context.setCount(context.count + 1);
    context.setCartProducts([...context.cartProducts, productData]);
  };
  const CheckProduct = (id: number) => {
    return cartProducts.some((product: { id: number }) => product.id === id);
  };

  const favoriteProduct = () => {
    return (
      <Button
        type="button"
        aria-label="Add to favorites"
        className="absolute top-0 right-0 items-end justify-end w-8 h-8 py-2 bg-transparent p-3"
        onClick={(e) => {
          e.stopPropagation();
          // toggleFavorite();
        }}
      >
        <FavoriteProduct fillColor="transparent" />
      </Button>
    );
  };

  return (
    <div className="bg-white w-72 h-auto rounded-lg border border-slate-300">
      <div className="relative mb-1 w-full aspect-[6/6] overflow-hidden rounded-t-lg bg-slate-200">
        <button
          type="button"
          disabled={!isHydrated}
          aria-label={`Ver detalles de ${title}`}
          onClick={() => showProduct(item)}
          className={`w-full h-full block text-left p-0 border-0 bg-transparent ${
            isHydrated ? "cursor-pointer" : "cursor-wait"
          }`}
        >
          <span className="absolute bottom-0 left-0 backdrop-blur-sm bg-white/30 rounded-lg text-gray-800 text-xs m-2 px-3 py-0.5 font-medium z-10">
            {title}
          </span>

          <img
            src={
              images ||
              (typeof defaultImages === "string"
                ? defaultImages
                : (defaultImages as any)?.src)
            }
            alt={title}
            className="w-full h-auto object-cover rounded-t-lg"
            referrerPolicy="no-referrer"
            onError={({ currentTarget }) => {
              currentTarget.onerror = null;
              currentTarget.src =
                typeof defaultImages === "string"
                  ? defaultImages
                  : (defaultImages as any)?.src;
            }}
            loading="lazy"
          />
        </button>

        {favoriteProduct()}
      </div>

      <p className="flex justify-between px-2 items-center">
        <span className="text-sm font-light">{category}</span>
        <span className="text-lg font-semibold">${price}</span>
      </p>

      {CheckProduct(id) ? (
        <div className="flex justify-center p-2">
          <Button type="button" className="justify-center">
            <CheckCircle fillColor="transparent" />
            Added To Cart
          </Button>
        </div>
      ) : (
        <div className="flex justify-center p-2">
          <Button
            disabled={!isHydrated}
            onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
              event.stopPropagation();
              addProductsToCart(event, item);
            }}
            className={`justify-center focus:outline-none focus:ring-2 focus:ring-black transition-transform ${
              !isHydrated ? "opacity-70 cursor-wait" : "active:scale-95"
            }`}
            type="button"
          >
            <PlusCircle fillColor="transparent" />
            Add To Cart
          </Button>
        </div>
      )}
    </div>
  );
};

