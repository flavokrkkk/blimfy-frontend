import { ICurrentUser } from "@/entities/user/types";

export const enum EDMChannelType {
  DM = "DM",
  DM_GROUP = "GROUP_DM",
}

export interface INewDMMessageDto {
  content: string;
  dmChannelId: string;
}

export interface IDMChannelDto {
  id: string;
  type: EDMChannelType;
  ownerId: string;
  name: string;
  icon: string;
  recipients: Array<ICurrentUser>;
}

export interface INewDMChannelDto {
  recipients: Array<string>;
  type: EDMChannelType;
}

export interface IUpdateDmChannel {
  dmChannelId: string;
  name: string;
  icon: string;
}

export interface IDMChannelMessage {
  id: string;
  dmChannelId: string;
  content: string;
  pinned: true;
  createdDate: string;
  updatedDate: string;
  author: ICurrentUser;
}
