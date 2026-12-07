import axios from "axios";
import { Data } from "@app-types/dataTypes";
import { URLAPI } from "@utils/Api";

const FALLBACK_PRODUCTS: Data[] = [
  {
    id: 1,
    title: "Chaqueta Denim Clásica",
    price: 85,
    description: "Chaqueta de mezclilla resistente ideal para uso diario.",
    category: { id: 1, name: "Clothes", image: "https://picsum.photos" },
    images: ["https://picsum.photos"],
  },
  {
    id: 2,
    title: "Zapatillas Running Pro",
    price: 120,
    description: "Zapatillas ligeras con amortiguación de alto rendimiento.",
    category: { id: 4, name: "Shoes", image: "https://picsum.photos" },
    images: ["https://picsum.photos"],
  },
  {
    id: 3,
    title: "Audífonos Inalámbricos Studio",
    price: 150,
    description: "Cancelación activa de ruido y batería de 30 horas.",
    category: { id: 2, name: "Electronics", image: "https://picsum.photos" },
    images: ["https://picsum.photos"],
  },
];

export const fetchProducts = async (): Promise<Data[]> => {
  try {
    const response = await axios.get<Data[]>(URLAPI);
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error capturado:", error.message);
      return FALLBACK_PRODUCTS;
    }
    throw error;
  } finally {
    console.info("succes");
  }
};

// fetchProducts().catch((err) => console.error("error manejado", err));
