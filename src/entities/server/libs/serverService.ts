import { axiosAuth } from "@/shared";
import {
  IInviteServer,
  IMember,
  INewServerDto,
  IServerDto,
} from "../types/types";
import { EServerEndpoints } from "../utils/endpoints";
import { IChannel } from "@/entities/channel/types/types";
import { EUserEndpoints } from "@/entities/user/utils/endpoints";

class ServerService {
  private static instance: ServerService;

  public static getInstance(): ServerService {
    if (!ServerService.instance) {
      ServerService.instance = new ServerService();
    }

    return ServerService.instance;
  }

  public async createServer(requestDto: INewServerDto): Promise<IServerDto> {
    const { data } = await axiosAuth.post<IServerDto>(EServerEndpoints.SERVER, {
      ...requestDto,
    });
    return data;
  }

  public async modifyServer(requestDto: IServerDto): Promise<IServerDto> {
    const { data } = await axiosAuth.put<IServerDto>(
      `${EServerEndpoints.SERVER}/${requestDto.id}`,
      {
        ...requestDto,
      }
    );
    return data;
  }

  public async getAllServers(): Promise<Array<IServerDto>> {
    const { data } = await axiosAuth.get<Array<IServerDto>>(
      `${EUserEndpoints.CURRENT_USER}/${EServerEndpoints.SERVER}`
    );

    return data;
  }

  public async getServerById({
    serverId,
  }: {
    serverId: string;
  }): Promise<IServerDto> {
    const { data } = await axiosAuth.get<IServerDto>(
      `${EServerEndpoints.SERVER}/${serverId}`
    );
    return data;
  }

  public async deleteServerById({ serverId }: { serverId: string }) {
    return axiosAuth.delete<IServerDto>(
      `${EServerEndpoints.SERVER}/${serverId}`
    );
  }

  public async getAllServerMembers({
    serverId,
  }: {
    serverId: string;
  }): Promise<Array<IMember>> {
    const { data } = await axiosAuth.get<Array<IMember>>(
      `${EServerEndpoints.SERVER}/${serverId}/members`
    );
    return data;
  }

  public async getAllInvitesServer({
    serverId,
  }: {
    serverId: string;
  }): Promise<Array<IInviteServer>> {
    const { data } = await axiosAuth.get<Array<IInviteServer>>(
      `${EServerEndpoints.SERVER}/${serverId}/invites`
    );
    return data;
  }

  public async getAllChannelsServer({
    serverId,
  }: {
    serverId: string;
  }): Promise<Array<IChannel>> {
    const { data } = await axiosAuth.get<Array<IChannel>>(
      `${EServerEndpoints.SERVER}/${serverId}/channels`
    );
    return data;
  }

  public async changeServerOwner({
    ownerId,
    serverId,
  }: {
    ownerId: string;
    serverId: string;
  }) {
    return await axiosAuth.patch(`${EServerEndpoints.SERVER}/${serverId}`, {
      ownerId,
    });
  }

  public async getCurrentMemberByServer({
    serverId,
  }: {
    serverId: string;
  }): Promise<IMember> {
    const { data } = await axiosAuth.get<IMember>(
      `${EUserEndpoints.CURRENT_USER}/${EServerEndpoints.SERVER}/${serverId}/member`
    );

    return data;
  }

  public async deleteMember({
    serverId,
    memberId,
  }: {
    serverId: string;
    memberId: string;
  }) {
    return await axiosAuth.delete(
      `${EServerEndpoints.SERVER}/${serverId}/member/${memberId}`
    );
  }
}

export const {
  createServer,
  deleteMember,
  changeServerOwner,
  deleteServerById,
  getAllChannelsServer,
  getAllInvitesServer,
  getCurrentMemberByServer,
  getAllServerMembers,
  getAllServers,
  getServerById,
  modifyServer,
} = ServerService.getInstance();
