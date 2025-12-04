import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { ShoppingBag, UserPlus, UsersRound, Zap } from "lucide-react";

export const personalNavigates = [
  {
    id: 1,
    route: ERouteNames.FRIEND_ROUTE,
    title: "Друзья",
    icon: <UsersRound className="h-5 w-5 mr-3" />,
  },
  {
    id: 2,
    route: ERouteNames.CONVERSATION_REQUEST_ROUTE,
    title: "Запросы общения",
    icon: <UserPlus className="h-5 w-5 mr-3" />,
  },
  {
    id: 3,
    route: ERouteNames.STORE_ROUTE,
    title: "Hyper",
    icon: <Zap className="h-5 w-5 mr-3" />,
  },
  {
    id: 4,
    route: ERouteNames.SHOP_ROUTE,
    title: "Магазин",
    icon: <ShoppingBag className="h-5 w-5 mr-3" />,
  },
];
