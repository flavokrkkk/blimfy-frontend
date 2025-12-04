import {
  deleteAccessToken,
  getAccessToken,
  setAccessToken,
} from "@/entities/token/libs/tokenService";
import {
  FC,
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { IViewerState } from "../types/types";
import { ViewerContext } from "../context/viewerContext";

export const ViewerProvider: FC<PropsWithChildren> = ({ children }) => {
  const [viewer, setViewer] = useState<IViewerState>({
    isAuthenticated: false,
  });

  const handleLoginViewer = useCallback((accessToken: string) => {
    setViewer({
      isAuthenticated: true,
      accessToken,
    });
    setAccessToken(accessToken);
  }, []);

  const handleLogoutViewer = useCallback(() => {
    setViewer({
      isAuthenticated: false,
      accessToken: null,
    });
    deleteAccessToken();
  }, []);

  const values = useMemo(
    () => ({
      isAuthenticated: viewer.isAuthenticated,
      accessToken: viewer.accessToken,
      loginViewer: handleLoginViewer,
      logoutViewer: handleLogoutViewer,
    }),
    [viewer.isAuthenticated, viewer.accessToken]
  );
  useEffect(() => {
    const token = getAccessToken();

    if (token && !viewer.isAuthenticated) {
      setViewer({
        isAuthenticated: true,
        accessToken: token,
      });
    }
  }, []);

  return (
    <ViewerContext.Provider value={values}>{children}</ViewerContext.Provider>
  );
};
