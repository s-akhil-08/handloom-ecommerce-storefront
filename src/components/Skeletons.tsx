export function Skeleton({ className = ' ' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-stone/60 dark:bg-stone/20 rounded ${className}`} />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col w-full bg-paper p-[16px] relative h-full">
      <div className="w-full aspect-[3/4] bg-stone rounded-md overflow-hidden relative mb-[16px]">
        <Skeleton className="w-full h-full" />
      </div>
      <div className="flex flex-col flex-1 space-y-2">
        <Skeleton className="h-[20px] w-[80%] rounded" />
        <Skeleton className="h-[12px] w-[35%] rounded mb-1" />
        <Skeleton className="h-[14px] w-[95%] rounded" />
        <Skeleton className="h-[14px] w-[65%] rounded" />
      </div>
      <div className="mt-auto pt-[16px] flex gap-[8px] relative z-10">
        <Skeleton className="h-[34px] flex-1 rounded" />
        <Skeleton className="h-[34px] w-[36px] rounded" />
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[48px] lg:gap-[64px]">
        {/* Gallery Skeleton */}
        <div className="w-full flex flex-col-reverse md:flex-row gap-[16px] items-center md:items-start justify-center">
          <div className="flex md:flex-col gap-[10px] overflow-x-auto">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="w-[60px] h-[75px] sm:w-[68px] sm:h-[86px] rounded-lg shrink-0" />
            ))}
          </div>
          <div className="w-full max-w-[380px] aspect-[3/4] rounded-xl shrink-0">
            <Skeleton className="w-full h-full rounded-xl" />
          </div>
        </div>

        {/* Details Skeleton */}
        <div className="w-full flex flex-col space-y-6 pt-[16px]">
          <Skeleton className="h-[14px] w-[30%] rounded" />
          <Skeleton className="h-[38px] w-[80%] rounded" />
          <div className="flex gap-[12px] pt-2">
            <Skeleton className="h-[34px] w-[90px] rounded-full" />
            <Skeleton className="h-[34px] w-[90px] rounded-full" />
            <Skeleton className="h-[34px] w-[90px] rounded-full" />
          </div>
          <div className="space-y-2 pt-4">
            <Skeleton className="h-[14px] w-[100%] rounded" />
            <Skeleton className="h-[14px] w-[95%] rounded" />
            <Skeleton className="h-[14px] w-[70%] rounded" />
          </div>
          <div className="pt-4 flex gap-[12px]">
            <Skeleton className="h-[48px] flex-1 rounded" />
            <Skeleton className="h-[48px] w-[48px] rounded" />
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
