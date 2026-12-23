import { Data } from "../../types/dataTypes";
import { URLAPI } from "@utils/Api";

export const FALLBACK_PRODUCTS: Data[] = [
  {
    id: 1,
    title: "Chaqueta Denim Clásica",
    price: 85,
    description: "Chaqueta de mezclilla resistente ideal para uso diario.",
    category: {
      id: 1,
      name: "Clothes",
      title: "Clothes",
      image: "https://picsum.photos",
    },
    images: undefined
  },
  {
    id: 2,
    title: "Zapatillas Running Pro",
    price: 120,
    description: "Zapatillas ligeras con amortiguación de alto rendimiento.",
    category: {
      id: 4,
      name: "Shoes",
      title: "Shoes",
      image: "https://picsum.photos",
    },
    images: undefined
  },
  {
    id: 3,
    title: "Audífonos Inalámbricos Studio",
    price: 150,
    description: "Cancelación activa de ruido y batería de 30 horas.",
    category: {
      id: 2,
      name: "Electronics",
      title: "Electronics",
      image: "https://picsum.photos",
    },
    images: undefined
  },
];

export const fetchProducts = async (): Promise<Data[]> => {
  try {
    const response = await fetch(URLAPI, {
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return FALLBACK_PRODUCTS;
    }

    const data: Data[] = await response.json();
    return Array.isArray(data) && data.length > 0 ? data : FALLBACK_PRODUCTS;
  } catch {
    console.warn("API externa no disponible, cargando productos mock.");
    return FALLBACK_PRODUCTS;
  }
};
