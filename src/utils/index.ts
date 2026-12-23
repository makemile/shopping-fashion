import { Product } from "@app-types/dataTypes";


export const TotalPrice = (products: Product[]): number =>
  products.reduce((sum, product) => sum + product.price, 0);

export const currentDate = () => new Date().toLocaleDateString();
