import { fetchProducts } from "@components/service/apiService";
import { Home } from "@Pages/Home/Home";

export default async function HomePage() {
  const products = await fetchProducts();
  return <Home initialProducts={products}/>;
}
