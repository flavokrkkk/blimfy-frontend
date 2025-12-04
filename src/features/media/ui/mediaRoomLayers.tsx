import { FC, useEffect } from "react";
import "@livekit/components-styles";
import { VideoConference } from "./videoConference";
import { IChannel } from "@/entities/channel/types/types";
import MediaRoomConnected from "./mediaRoomConnected";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useActions } from "@/shared/hooks/useActions";
import { mediaRoomToolSliceSelectorsCache } from "@/entities/mediaRoom/models/store/selectors";
import { ICurrentUser } from "@/entities/user/types";
import { SettingsMenu } from "./setting/settingsMenu";
import { useMediaToken } from "../hooks/useMediaToken";
import { Loader2 } from "lucide-react";

interface IMediaRoomProps {
  chatId: string;
  video: boolean;
  audio: boolean;
  channel?: IChannel;
  type: "conversation" | "channel";
  currentUser: ICurrentUser | undefined;
}

const MediaRoomLayers: FC<IMediaRoomProps> = ({
  audio,
  chatId,
  video,
  channel,
  type,
  currentUser,
}) => {
  const { token, isLoading } = useMediaToken(currentUser, channel, type);
  const { connectToRoom } = useActions();
  const isConnected = useAppSelector(
    mediaRoomToolSliceSelectorsCache.isConnected
  );

  useEffect(() => {
    if (token && !isConnected && channel) {
      connectToRoom({
        token,
        audio,
        video,
        chatId,
        type: type as "conversation" | "channel",
        channel,
      });
    }
  }, [token, isConnected, audio, video, chatId, connectToRoom, channel, type]);

  if (token === "" || isLoading) {
    return (
      <div className="flex flex-col flex-1 justify-center items-center">
        <Loader2 className="h-7 w-7 text-zinc-500 animate-spin my-4" />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">Loading....</p>
      </div>
    );
  }

  if (!isConnected) return null;

  return (
    <MediaRoomConnected chatId={chatId}>
      <VideoConference SettingsComponent={SettingsMenu} />
    </MediaRoomConnected>
  );
};

export default MediaRoomLayers;
