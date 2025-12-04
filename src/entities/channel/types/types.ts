import { ICurrentUser } from "@/entities/user/types";
import { EChannelType } from "@/shared/libs/utils/channelVariables";

export interface IChannel {
  id: string;
  serverId: string;
  name: string;
  type: EChannelType;
  position: number;
}

export interface INewChannelDto {
  serverId: string;
  name: string;
  type: EChannelType;
}

export interface IChannelMessage {
  id: string;
  channelId: string;
  content: string;
  pinned: true;
  createdDate: string;
  updatedDate: string;
  author: ICurrentUser;
}

export interface INewChannelMessageDto {
  channelId: string;
  content: string;
}
