export const ProductSkeleton = () => (
  <div className="product-card p-3 md:p-5 animate-pulse">
    <div className="mb-3 md:mb-5 rounded-[16px] md:rounded-[24px] bg-gray-200/60 p-3 md:p-4">
      <div className="h-36 md:h-52 w-full rounded-[12px] md:rounded-[20px] bg-gray-300/50" />
    </div>
    <div className="space-y-3 md:space-y-4">
      <div className="flex items-center gap-2">
        <div className="h-3 w-20 rounded-full bg-gray-200/70" />
        <div className="h-3 w-12 rounded-full bg-gray-200/70" />
      </div>
      <div className="h-5 w-3/4 rounded-full bg-gray-200/80" />
      <div className="h-3 w-full rounded-full bg-gray-200/60" />
      <div className="h-3 w-2/3 rounded-full bg-gray-200/60" />
      <div className="flex justify-between items-end border-t border-[var(--line)] pt-3 md:pt-4">
        <div className="h-7 w-16 rounded-full bg-gray-200/80" />
        <div className="h-9 w-20 rounded-full bg-gray-200/80" />
      </div>
    </div>
  </div>
);

export const OrderSkeleton = () => (
  <div className="story-card p-4 md:p-6 animate-pulse">
    <div className="flex flex-col gap-3 md:gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-2">
        <div className="h-3 w-24 rounded-full bg-gray-200/70" />
        <div className="h-6 w-32 rounded-full bg-gray-200/80" />
        <div className="h-3 w-40 rounded-full bg-gray-200/60" />
      </div>
      <div className="flex gap-2">
        <div className="h-10 w-20 rounded-full bg-gray-200/70" />
        <div className="h-10 w-20 rounded-full bg-gray-200/70" />
      </div>
    </div>
  </div>
);

export const PageSkeleton = () => (
  <div className="page-shell pb-6">
    <section className="section-wrap pt-5 md:pt-8 animate-pulse">
      <div className="story-card p-4 md:p-8">
        <div className="h-3 w-28 rounded-full bg-gray-200/70 mb-3" />
        <div className="h-8 w-3/4 rounded-full bg-gray-200/80 mb-3" />
        <div className="h-4 w-1/2 rounded-full bg-gray-200/60" />
      </div>
    </section>
    <section className="section-wrap mt-5 md:mt-8">
      <div className="grid gap-3 md:gap-6 grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4].map(i => <ProductSkeleton key={i} />)}
      </div>
    </section>
  </div>
);
