import { FC, PropsWithChildren, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { useViewer } from "../../model/hooks/useViewer";
import { getAccessToken } from "@/entities/token/libs/tokenService";

export const privatePage = (children: React.ReactNode) => {
  return <PrivatePage>{children}</PrivatePage>;
};

const PrivatePage: FC<PropsWithChildren> = ({ children }) => {
  const navigate = useNavigate();
  const { isAuthenticated, loginViewer } = useViewer();
  const pathname = useLocation();

  useEffect(() => {
    const token = getAccessToken();
    if (token) {
      loginViewer(token);
    } else {
      navigate(`/${ERouteNames.AUTH_ROUTE}`, { replace: true });
    }
  }, [isAuthenticated, pathname, navigate]);

  return isAuthenticated ? children : null;
};
