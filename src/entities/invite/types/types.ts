export interface IInviteDto {
  id?: string;
  serverId: string;
  authorMemberId: string;
}

export interface IInviteInfoDto {
  inviteId: string;
  serverName: string;
  serverAvatar: string;
  countMembers: number;
  referrerUsername: string;
}
