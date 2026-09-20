export function Skeleton({ className = ' ' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-stone/60 dark:bg-stone/20 rounded ${className}`} />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col w-full bg-paper p-[16px] rounded-md border border-smoke/40 h-full">
      <Skeleton className="w-full aspect-[3/4] rounded-md mb-[16px]" />
      <div className="flex flex-col flex-1 space-y-3">
        <Skeleton className="h-[20px] w-[80%] rounded" />
        <Skeleton className="h-[12px] w-[35%] rounded" />
        <Skeleton className="h-[14px] w-[95%] rounded" />
        <Skeleton className="h-[14px] w-[65%] rounded" />
        <div className="mt-auto pt-[16px] flex gap-[8px]">
          <Skeleton className="h-[34px] flex-1 rounded" />
          <Skeleton className="h-[34px] w-[36px] rounded" />
        </div>
      </div>
    </div>
  );
}

export function CategoryTileSkeleton() {
  return (
    <div className="w-[80vw] md:w-[320px] lg:w-[400px] shrink-0">
      <Skeleton className="w-full aspect-[3/4] rounded-lg mb-[12px]" />
      <Skeleton className="h-[16px] w-[50%] mx-auto rounded" />
    </div>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="container-custom py-[48px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[64px]">
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-[16px]">
          <div className="flex md:flex-col gap-[12px] overflow-x-auto">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="w-[70px] h-[90px] rounded-md shrink-0" />
            ))}
          </div>
          <div className="flex-1 aspect-[3/4] rounded-lg">
            <Skeleton className="w-full h-full rounded-lg" />
          </div>
        </div>
        <div className="lg:col-span-5 flex flex-col space-y-6">
          <Skeleton className="h-[14px] w-[30%] rounded" />
          <Skeleton className="h-[38px] w-[85%] rounded" />
          <div className="space-y-2 pt-4">
            <Skeleton className="h-[14px] w-[100%] rounded" />
            <Skeleton className="h-[14px] w-[95%] rounded" />
            <Skeleton className="h-[14px] w-[70%] rounded" />
          </div>
          <div className="pt-6">
            <Skeleton className="h-[48px] w-full rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="container-custom py-[48px]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-[32px]">
        <div className="space-y-3">
          <Skeleton className="h-[44px] w-full rounded-lg" />
          <Skeleton className="h-[44px] w-full rounded-lg" />
          <Skeleton className="h-[44px] w-full rounded-lg" />
        </div>
        <div className="md:col-span-3 space-y-6 p-6 border border-smoke/60 rounded-xl">
          <Skeleton className="h-[24px] w-[35%] rounded" />
          <div className="space-y-4 pt-2">
            <Skeleton className="h-[52px] w-full rounded-lg" />
            <Skeleton className="h-[52px] w-full rounded-lg" />
            <Skeleton className="h-[52px] w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConsultationListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="p-4 border border-smoke/60 rounded-lg space-y-3">
          <Skeleton className="h-[18px] w-[50%] rounded" />
          <Skeleton className="h-[14px] w-[30%] rounded" />
          <Skeleton className="h-[14px] w-[70%] rounded" />
        </div>
      ))}
    </div>
  );
}
