import { CardSkeleton } from "@helper/Skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="h-10 w-72 md:w-96 rounded-3xl bg-slate-200 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 w-auto max-w-screen-lg lg:grid-cols-3 items-center">
        {[...Array(6)].map((_, index) => (
          <CardSkeleton key={`route-skeleton-${index}`} />
        ))}
      </div>
    </div>
  );
}
