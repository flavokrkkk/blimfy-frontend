import { ICurrentUser } from "@/entities/user/types";

export interface IServerDto {
  id: string;
  ownerId: string;
  name: string;
  icon: string;
  bannerColor: string;
  description: string;
  createdDate: string;
}

export interface INewServerDto {
  name: string;
  icon: string;
}

export interface IMember {
  id: string;
  serverId: string;
  userId: string;
  nick: string;
  joinedAt: string;
  roles: [
    {
      id: string;
      name: string;
      permissions: string;
      position: number;
      hoist: boolean;
      mentionable: boolean;
      color: string;
    }
  ];
  user: ICurrentUser;
}

export interface IInviteServer {
  id: string;
  serverId: string;
  authorId: string;
}
