import { cn } from "@/shared";
import { useSkeletonImage } from "@/shared/hooks/useSkeletonImage";
import { Avatar, AvatarImage } from "@/shared/ui/avatar";
import { Skeleton } from "@/shared/ui/skeleton";
import { AvatarFallback } from "@radix-ui/react-avatar";
import { FC } from "react";

interface IUserAvatar {
  src?: string;
  className?: string;
  fallbackName: string;
}
export const UserAvatar: FC<IUserAvatar> = ({
  className,
  src,
  fallbackName,
}) => {
  const { isLoaded, handleIsLoaded } = useSkeletonImage();
  return (
    <Avatar className={cn("h-7 w-7 md:h-10 md:w-10 relative", className)}>
      <AvatarImage src={src} onLoad={handleIsLoaded} />
      <AvatarFallback className="absolute uppercase z-50 text-zinc-300 flex items-center justify-center w-full h-full">
        {fallbackName[0]}
      </AvatarFallback>
      {!isLoaded && (
        <Skeleton className="h-12 w-12 rounded-full animate-none bg-zinc-500" />
      )}
    </Avatar>
  );
};
