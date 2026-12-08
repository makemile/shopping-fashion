/**
 * This function calculates Total price of a new order
 * @param {Array} products
 * @returns {number} Total price
 */

import { Product } from "@app-types/dataTypes";

export const TotalPrice = (products: Product) =>
  products.reduce((sum, product) => sum + product.price, 0);

export const currentDate = () => new Date().toLocaleDateString();
