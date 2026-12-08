import { ContextType } from "@context/index";

export interface Data {
  category: {
    title: any;
    id: number;
    image: string;
    name: string;
  };
  id: number;
  description: string;
  price: number;
  title: string;
}

export interface Product {
  reduce(arg0: (sum: any, product: any) => any, arg1: number): unknown;
  count: number;
  id: number;
  title: string;
  price: number;
  images: string;
  category: {
    id: number;
    image: string;
    name: string;
  };
}

export interface CardUIProps extends ContextType {
  title: string;
  images: string;
  category: string;
  price: number;
  showProduct: (item: Product) => void;
  item: Product;
  id: number;
}

export interface OrdersCardProps {
  count: number;
  price: number | string;
  title: string;
}

export interface Sekeleton {}
