const SkeletonCard = () => (
  <div className="animate-pulse">
    <div className="skeleton aspect-[3/4] w-full rounded-none bg-gray-100 dark:bg-maroon-900" />
    <div className="pt-4 space-y-2 px-1">
      <div className="skeleton h-2.5 w-20 bg-gray-100 dark:bg-maroon-900 rounded" />
      <div className="skeleton h-5 w-3/4 bg-gray-100 dark:bg-maroon-900 rounded" />
      <div className="skeleton h-3 w-16 bg-gray-100 dark:bg-maroon-900 rounded" />
      <div className="skeleton h-5 w-24 bg-gray-100 dark:bg-maroon-900 rounded" />
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
    {[...Array(count)].map((_, i) => <SkeletonCard key={i} />)}
  </div>
);

export default SkeletonCard;
