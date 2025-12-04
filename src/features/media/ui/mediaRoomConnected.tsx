import React, { FC, PropsWithChildren } from "react";
import { useDisconnect } from "../hooks/useDisconnect";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomToolSliceSelectorsCache } from "@/entities/mediaRoom/models/store/selectors";

const MediaRoomConnected: FC<PropsWithChildren & { chatId: string }> = ({
  children,
  chatId,
}) => {
  const currentChatId = useAppSelector(
    mediaRoomToolSliceSelectorsCache.currentChatId
  );

  const { handleDisconnect } = useDisconnect("channel");

  React.useEffect(() => {
    if (currentChatId !== chatId) {
      handleDisconnect();
    }
  }, [chatId, currentChatId, handleDisconnect]);
  return <>{children}</>;
};

export default MediaRoomConnected;
