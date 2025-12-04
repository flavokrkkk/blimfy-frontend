import "@livekit/components-styles";
import { IChannel } from "@/entities/channel/types/types";
import { FC } from "react";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomToolSliceSelectorsCache } from "@/entities/mediaRoom/models/store/selectors";
import { VoiceChannelEmpty } from "./prefabs/voiceChannelEmpty";
import MediaRoomLayers from "./mediaRoomLayers";
import { ICurrentUser } from "@/entities/user/types";

interface IMediaRoomProps {
  chatId: string;
  video: boolean;
  audio: boolean;
  channel?: IChannel;
  type: "conversation" | "channel";
  currentUser: ICurrentUser | undefined;
}

const MediaRoom: FC<IMediaRoomProps> = (props) => {
  const isConnected = useAppSelector(
    mediaRoomToolSliceSelectorsCache.isConnected
  );

  const lastRoomContext = useAppSelector(
    mediaRoomToolSliceSelectorsCache.lastRoomContext
  );

  return !isConnected && lastRoomContext?.chatId === props.chatId ? (
    <VoiceChannelEmpty titleVoice={props.channel?.name} />
  ) : (
    <MediaRoomLayers {...props} />
  );
};

export default MediaRoom;
