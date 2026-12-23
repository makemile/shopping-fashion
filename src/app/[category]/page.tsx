import { fetchProducts } from "@components/service/apiService";
import { Home } from "@Pages/Home/Home";

export default async function CategoryPage({
  params,
}: Readonly<{
  params: Promise<{ category: string }>;
}>) {
  const { category } = await params;
  const products = await fetchProducts();

  return <Home initialProducts={products} category={category} />;
}
