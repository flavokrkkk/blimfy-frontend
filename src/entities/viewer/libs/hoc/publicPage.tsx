import { FC, PropsWithChildren, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useViewer } from "../../model/hooks/useViewer";
import { getAccessToken } from "@/entities/token/libs/tokenService";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";

export const publicPage = (children: React.ReactNode) => {
  return <PublicPage>{children}</PublicPage>;
};

const PublicPage: FC<PropsWithChildren> = ({ children }) => {
  const { isAuthenticated, loginViewer } = useViewer();
  const pathname = useLocation();

  const navigate = useNavigate();

  useEffect(() => {
    const token = getAccessToken();

    if (token) {
      loginViewer(token);
      navigate(
        `/${ERouteNames.CHANNELS_ROUTE}/${ERouteNames.ME_ROUTE}/${ERouteNames.FRIEND_ROUTE}`,
        {
          replace: true,
        }
      );
    }
  }, [isAuthenticated, navigate, pathname]);

  return children;
};
