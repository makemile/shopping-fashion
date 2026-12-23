import { OrderCard } from "@components/OrderCard/OrderCard";


export default async function MyOrderDetailPage({
  params,
  searchParams,
}: Readonly<{
  params: Promise<{ id: string }>;
  searchParams: Promise<{ success?: string }>;
}>) {
  const { id } = await params;
 const { success } = await searchParams;

  return <OrderCard id={id} isSuccess={success === "true"} count={0} price={""} title={""} images={""} />;
}
