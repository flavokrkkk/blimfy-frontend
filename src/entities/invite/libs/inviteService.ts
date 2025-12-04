import { axiosAuth } from "@/shared";
import { IInviteDto, IInviteInfoDto } from "../types/types";
import { EInviteEndpoints } from "../utils/endpoints";

class InviteService {
  private static instance: InviteService;

  public static getInstance(): InviteService {
    if (!InviteService.instance) {
      InviteService.instance = new InviteService();
    }

    return InviteService.instance;
  }

  public async upsertInvite({
    inviteDto,
  }: {
    inviteDto: IInviteDto;
  }): Promise<IInviteDto> {
    const { data } = await axiosAuth.post<IInviteDto>(EInviteEndpoints.INVITE, {
      ...inviteDto,
    });
    return data;
  }

  public async useInvite({ inviteId }: { inviteId: string }) {
    return axiosAuth.post(`${EInviteEndpoints.INVITE}/${inviteId}`);
  }

  public async deleteInvite({ inviteId }: { inviteId: string }) {
    return axiosAuth.delete(`${EInviteEndpoints.INVITE}/${inviteId}`);
  }

  public async getInviteInfo({
    inviteId,
  }: {
    inviteId: string;
  }): Promise<IInviteInfoDto> {
    const { data } = await axiosAuth.get<IInviteInfoDto>(
      `${EInviteEndpoints.INVITE}/${inviteId}`
    );

    return data;
  }
}

export const { upsertInvite, useInvite, deleteInvite, getInviteInfo } =
  InviteService.getInstance();
