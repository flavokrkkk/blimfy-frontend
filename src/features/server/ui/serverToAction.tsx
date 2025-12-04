import { cn } from "@/shared";
import { EMatchPathnameVariables, matchPath } from "@/shared/helpers/matchPath";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { Image } from "@/shared/ui/image";
import TooltipAction from "@/shared/ui/tooltipAction";
import { useLocation, useNavigate } from "react-router-dom";

export const ServerToAction = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const pathnameMatch = matchPath(pathname);

  const handleToNavigate = () => {
    navigate(
      `/${ERouteNames.CHANNELS_ROUTE}/${ERouteNames.ME_ROUTE}/${ERouteNames.FRIEND_ROUTE}`
    );
  };
  return (
    <div>
      <TooltipAction side="right" align="center" label="Личные сообщения">
        <button
          disabled={pathnameMatch === EMatchPathnameVariables.ME_SIDE}
          className="group relative flex items-center disabled:cursor-pointer"
          onClick={handleToNavigate}
        >
          <div
            className={cn(
              "absolute left-0 bg-emerald-500 rounded-r-full transition-all w-1",
              pathnameMatch !== EMatchPathnameVariables.ME_SIDE &&
                "group-hover:h-[20px]",
              pathnameMatch === EMatchPathnameVariables.ME_SIDE
                ? "h-[36px]"
                : "h-2"
            )}
          />
          <div
            className={cn(
              "relative group flex mx-3 h-[48px] w-[48px] rounded-[24px] group-hover:rounded-[16px] transition-all overflow-hidden",
              pathnameMatch === EMatchPathnameVariables.ME_SIDE &&
                "bg-primary/10 text-primary rounded-[16px]"
            )}
          >
            <Image
              alt="logo-blimfy-v2"
              src="/images/blimfy-logo-v3.png"
              className={cn(
                "object-cover transition-opacity duration-300 h-12 w-12"
              )}
            />
          </div>
        </button>
      </TooltipAction>
    </div>
  );
};
