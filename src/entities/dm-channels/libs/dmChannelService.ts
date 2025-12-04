import { axiosAuth } from "@/shared";
import { EDMChannelEndpoints } from "../utils/endpoints";
import { EUserEndpoints } from "@/entities/user/utils/endpoints";
import {
  IDMChannelDto,
  IDMChannelMessage,
  INewDMChannelDto,
  INewDMMessageDto,
  IUpdateDmChannel,
} from "../types/types";

class ConversationService {
  private static instance: ConversationService;

  public static getInstance(): ConversationService {
    if (!ConversationService.instance) {
      ConversationService.instance = new ConversationService();
    }

    return ConversationService.instance;
  }

  public async getAllDmChannels(): Promise<Array<IDMChannelDto>> {
    const { data } = await axiosAuth.get<Array<IDMChannelDto>>(
      `${EUserEndpoints.CURRENT_USER}/${EDMChannelEndpoints.DM_CHANNEL}`
    );
    return data;
  }

  public async createDmChannel(
    requestDto: INewDMChannelDto
  ): Promise<{ id: IDMChannelDto["id"] }> {
    const { data } = await axiosAuth.post<{ id: IDMChannelDto["id"] }>(
      EDMChannelEndpoints.DM_CHANNEL,
      {
        ...requestDto,
      }
    );

    return data;
  }

  public async modifyDmChannel(
    requestDto: IUpdateDmChannel
  ): Promise<IDMChannelDto> {
    const { data } = await axiosAuth.put<IDMChannelDto>(
      EDMChannelEndpoints.DM_CHANNEL,
      { ...requestDto }
    );
    return data;
  }

  public async getDmChannelsMessages({
    dmChannelId,
  }: {
    dmChannelId: string;
  }): Promise<Array<IDMChannelMessage>> {
    const { data } = await axiosAuth.get<Array<IDMChannelMessage>>(
      `${EDMChannelEndpoints.DM_CHANNEL}/${dmChannelId}/messages`
    );
    return data;
  }

  public async changeOwnerDmChannel({
    ownerId,
    dmChannelId,
  }: {
    ownerId: string;
    dmChannelId: string;
  }) {
    return axiosAuth.patch(`${EDMChannelEndpoints.DM_CHANNEL}/${dmChannelId}`, {
      ownerId,
    });
  }

  public async addRecipientInDm({
    recipients,
    dmChannelId,
  }: {
    recipients: Array<string>;
    dmChannelId: string;
  }): Promise<IDMChannelDto> {
    const { data } = await axiosAuth.patch<IDMChannelDto>(
      `${EDMChannelEndpoints.DM_CHANNEL}/${dmChannelId}/recipients`,
      { recipients }
    );

    return data;
  }

  public async getPinsMessages({
    dmChannelId,
    pageNumber,
    pageSize,
  }: {
    dmChannelId: string;
    pageNumber: string;
    pageSize: string;
  }): Promise<Array<IDMChannelMessage>> {
    const { data } = await axiosAuth.get<Array<IDMChannelMessage>>(
      `${EDMChannelEndpoints.DM_CHANNEL}/${dmChannelId}/pins?pageSize=${pageSize}&pageNumber=${pageNumber}`
    );
    return data;
  }

  public async deleteRecipientInGroup({
    dmChannelId,
    recipientId,
  }: {
    dmChannelId: string;
    recipientId: string;
  }) {
    return axiosAuth.delete(
      `${EDMChannelEndpoints.DM_CHANNEL}/${dmChannelId}/recipients/${recipientId}`
    );
  }

  public async pinDmMessage({ dmMessageId }: { dmMessageId: string }) {
    return axiosAuth.put(
      `${EDMChannelEndpoints.DM_MESSAGE}/${dmMessageId}/pins`
    );
  }

  public async unPinDmMessage({ dmMessageId }: { dmMessageId: string }) {
    return axiosAuth.delete(
      `${EDMChannelEndpoints.DM_MESSAGE}/${dmMessageId}/pins`
    );
  }

  public async createDmMessage(
    requestDto: INewDMMessageDto
  ): Promise<IDMChannelMessage> {
    const { data } = await axiosAuth.post<IDMChannelMessage>(
      EDMChannelEndpoints.DM_MESSAGE,
      {
        ...requestDto,
      }
    );

    return data;
  }

  public async deleteDmMessage({ dmMessageId }: { dmMessageId: string }) {
    return axiosAuth.delete(`${EDMChannelEndpoints.DM_MESSAGE}/${dmMessageId}`);
  }

  public async updateDmMessage(
    requestDto: INewDMMessageDto
  ): Promise<IDMChannelMessage> {
    const { data } = await axiosAuth.patch<IDMChannelMessage>(
      `${EDMChannelEndpoints.DM_MESSAGE}/${requestDto.dmChannelId}`,
      { ...requestDto }
    );

    return data;
  }
}

export const {
  pinDmMessage,
  unPinDmMessage,
  createDmMessage,
  deleteDmMessage,
  updateDmMessage,
  modifyDmChannel,
  changeOwnerDmChannel,
  addRecipientInDm,
  getAllDmChannels,
  getDmChannelsMessages,
  createDmChannel,
  deleteRecipientInGroup,
  getPinsMessages,
} = ConversationService.getInstance();
