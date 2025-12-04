import { useEffect } from "react";
import { socketSelectors } from "@/entities/socket/model/store/socketSlice";
import { useActions } from "./useActions";
import { useAppSelector } from "./useAppSelector";
import { useQueryCacheData } from "./useQueryCacheData";
import { ECachedKeys } from "../libs/utils/cacheKeys";
import { ICurrentUser } from "@/entities/user/types";

export const useSocketConnect = () => {
  const { connectionSocket } = useActions();

  const currentUser = useQueryCacheData<ICurrentUser>([
    ECachedKeys.CURRENT_USER,
  ]);

  const isConnected = useAppSelector(socketSelectors.isConnected);
  const socket = useAppSelector(socketSelectors.socket);

  useEffect(() => {
    if (!currentUser?.id) return;
    if (!isConnected) {
      connectionSocket({
        url: `/${currentUser.id}`,
      });
      return;
    }

    if (socket instanceof WebSocket) {
      socket.onclose = () => {
        connectionSocket({
          url: `/${currentUser.id}`,
        });
      };
    }

    return () => {
      if (socket instanceof WebSocket) {
        socket.onclose = null;
      }
    };
  }, [isConnected, socket, connectionSocket, currentUser?.id]);
};
