import { cn } from "@/shared";
import { useSkeletonImage } from "@/shared/hooks/useSkeletonImage";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { Image } from "@/shared/ui/image";
import { Skeleton } from "@/shared/ui/skeleton";
import TooltipAction from "@/shared/ui/tooltipAction";
import clsx from "clsx";
import { FC } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface INavigateServerItem {
  id: string;
  imageUrl: string;
  name: string;
}

export const ServerBadge: FC<INavigateServerItem> = ({
  id,
  imageUrl,
  name,
}) => {
  const { isLoaded, handleIsLoaded } = useSkeletonImage();
  const navigate = useNavigate();
  const { serverId } = useParams();

  const handleNavigate = () => navigate(`/${ERouteNames.CHANNELS_ROUTE}/${id}`);

  return (
    <TooltipAction side="right" align="center" label={name}>
      <button
        disabled={serverId === id}
        className="group relative flex items-center disabled:cursor-pointer"
        onClick={handleNavigate}
      >
        <div
          className={cn(
            "absolute left-0 bg-emerald-500 rounded-r-full transition-all w-1",
            serverId !== id && "group-hover:h-[20px]",
            serverId === id ? "h-[36px]" : "h-2"
          )}
        />
        <div
          className={cn(
            "relative group flex mx-3 h-[48px] w-[48px] rounded-[24px] group-hover:rounded-[16px] transition-all overflow-hidden",
            serverId === id && "bg-primary/10 text-primary rounded-[16px]"
          )}
        >
          {!isLoaded && (
            <Skeleton
              className={clsx(
                "h-12 w-12 absolute inset-0",
                serverId === id ? "rounded-[16px]" : " rounded-full"
              )}
            />
          )}
          <Image
            src={imageUrl}
            alt={name}
            className={cn(
              "object-cover transition-opacity duration-300 h-12 w-12",
              isLoaded ? "opacity-100" : "opacity-0"
            )}
            onLoad={handleIsLoaded}
          />
        </div>
      </button>
    </TooltipAction>
  );
};
