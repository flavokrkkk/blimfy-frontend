import { LiveKitRoom } from "@livekit/components-react";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useActions } from "@/shared/hooks/useActions";
import { mediaRoomToolSliceSelectorsCache } from "@/entities/mediaRoom/models/store/selectors";
import MediaRoomWrapper from "./mediaRoomWrapper";

export const MediaRoomProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { disconnectFromRoom } = useActions();
  const isConnected = useAppSelector(
    mediaRoomToolSliceSelectorsCache.isConnected
  );
  const roomToken = useAppSelector(mediaRoomToolSliceSelectorsCache.roomToken);
  const videoEnabled = useAppSelector(
    mediaRoomToolSliceSelectorsCache.videoEnabled
  );
  const audioEnabled = useAppSelector(
    mediaRoomToolSliceSelectorsCache.audioEnabled
  );

  const handleDisconnect = () => disconnectFromRoom();

  return (
    <>
      {isConnected && roomToken ? (
        <LiveKitRoom
          video={videoEnabled}
          audio={audioEnabled}
          token={roomToken}
          serverUrl={import.meta.env.VITE_LIVEKIT_URL}
          data-lk-theme="default"
          onDisconnected={handleDisconnect}
        >
          <MediaRoomWrapper>{children}</MediaRoomWrapper>
        </LiveKitRoom>
      ) : (
        children
      )}
    </>
  );
};
