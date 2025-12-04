import { IChannel } from "@/entities/channel/types/types";
import { ICurrentUser } from "@/entities/user/types";

export interface IMediaRoomSlice {
  selectRoom: IChannel | null;
  currentRoom: string;
  selectRoomType: "conversation" | "channel" | "";
  currentUser: ICurrentUser | null;
  memberInCurrentRoom: Array<{
    name: string;
    image: string;
    dominantImageColor: string;
  }>;
}

export interface MediaRoomState {
  micVolume: number;
  audioVolume: number;
  audioMuted: boolean;
  roomToken: string;
  isConnected: boolean;
  audioEnabled: boolean;
  videoEnabled: boolean;
  currentChatId: string;
  error: string | null;
  participantVolumes: Record<string, number>;
  lastRoomContext?: {
    chatId: string;
    type: "conversation" | "channel";
    channel?: IChannel;
  } | null;
}
