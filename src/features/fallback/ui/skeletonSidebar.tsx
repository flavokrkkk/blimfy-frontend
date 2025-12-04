import { Skeleton } from "@/shared/ui/skeleton";

export const SkeletonSidebar = () => {
  return (
    <div className="p-4">
      <Skeleton className="h-8 w-full mb-3 bg-zinc-700" />
      <Skeleton className="h-5 w-32 mb-3 bg-zinc-700" />
      {[...Array(5)].map((_, index) => {
        const randomWidth = Math.floor(Math.random() * (180 - 80 + 1)) + 80;
        return (
          <div key={index} className="flex items-center mb-2 space-y-1 ml-2">
            <Skeleton className="h-6 w-6 rounded-full mr-2 bg-zinc-700" />
            <Skeleton
              className={`h-5 bg-zinc-700 rounded-lg`}
              style={{
                width: randomWidth,
              }}
            />
          </div>
        );
      })}
      <Skeleton className="h-5 w-32 mt-4 mb-3 bg-zinc-700" />
      {[...Array(5)].map((_, index) => {
        const randomWidth = Math.floor(Math.random() * (160 - 80 + 1)) + 80;
        return (
          <div key={index} className="flex items-center mb-2 space-y-1 ml-2">
            <Skeleton className="h-6 w-6 rounded-full mr-2 bg-zinc-700" />
            <Skeleton
              className={`h-5 rounded-lg bg-zinc-700`}
              style={{
                width: randomWidth,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
