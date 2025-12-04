import { axiosAuth } from "@/shared";
import { EChannelEndpoints } from "../utils/endpoints";
import {
  IChannel,
  IChannelMessage,
  INewChannelDto,
  INewChannelMessageDto,
} from "../types/types";

class ChannelService {
  private static instance: ChannelService;

  public static getInstance(): ChannelService {
    if (!ChannelService.instance) {
      ChannelService.instance = new ChannelService();
    }

    return ChannelService.instance;
  }

  public async getChannelById({
    channelId,
  }: {
    channelId: string;
  }): Promise<IChannel> {
    const { data } = await axiosAuth.get<IChannel>(
      `${EChannelEndpoints.CHANNEL}/${channelId}`
    );
    return data;
  }

  public async createChannel({
    channelDto,
  }: {
    channelDto: INewChannelDto;
  }): Promise<IChannel> {
    const { data } = await axiosAuth.post<IChannel>(EChannelEndpoints.CHANNEL, {
      ...channelDto,
    });

    return data;
  }

  public async modifyChannel({ channelDto }: { channelDto: INewChannelDto }) {
    const { data } = await axiosAuth.put<IChannel>(EChannelEndpoints.CHANNEL, {
      ...channelDto,
    });
    return data;
  }

  public async deleteChannel({ channelId }: { channelId: string }) {
    return await axiosAuth.delete(`${EChannelEndpoints.CHANNEL}/${channelId}`);
  }

  public async getPinChannelMessages({
    channelId,
  }: {
    channelId: string;
  }): Promise<Array<IChannelMessage>> {
    const { data } = await axiosAuth.get<Array<IChannelMessage>>(
      `${EChannelEndpoints.CHANNEL}/${channelId}/pins`
    );
    return data;
  }

  public async createTextMessage({
    messageDto,
  }: {
    messageDto: INewChannelMessageDto;
  }): Promise<IChannelMessage> {
    const { data } = await axiosAuth.post<IChannelMessage>(
      EChannelEndpoints.CHANNEL_MESSAGE,
      { ...messageDto }
    );
    return data;
  }

  public async modifyTextMessage({
    messageDto,
    channelId,
  }: {
    messageDto: IChannelMessage;
    channelId: string;
  }): Promise<IChannelMessage> {
    const { data } = await axiosAuth.patch<IChannelMessage>(
      `${EChannelEndpoints.CHANNEL_MESSAGE}/${messageDto.id}`,
      { channelId, content: messageDto.content }
    );
    return data;
  }

  public async deleteTextMessage({ messageId }: { messageId: string }) {
    return await axiosAuth.delete(
      `${EChannelEndpoints.CHANNEL_MESSAGE}/${messageId}`
    );
  }

  public async getChannelMessages({
    messageInfo: { pageNumber, pageSize, channelId },
  }: {
    messageInfo: {
      pageNumber: number;
      pageSize: number;
      channelId: string;
    };
  }): Promise<Array<IChannelMessage>> {
    const { data } = await axiosAuth.get<Array<IChannelMessage>>(
      `${EChannelEndpoints.CHANNEL}/${channelId}/messages?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    return data;
  }

  public async pinChannelMessages({ messageId }: { messageId: string }) {
    return axiosAuth.put(
      `${EChannelEndpoints.CHANNEL_MESSAGE}/${messageId}/pins`
    );
  }
  public async unPinChannelMessages({ messageId }: { messageId: string }) {
    return axiosAuth.delete(
      `${EChannelEndpoints.CHANNEL_MESSAGE}/${messageId}/pins`
    );
  }
}

export const {
  getPinChannelMessages,
  getChannelById,
  createChannel,
  modifyTextMessage,
  deleteTextMessage,
  modifyChannel,
  deleteChannel,
  createTextMessage,
  pinChannelMessages,
  unPinChannelMessages,
  getChannelMessages,
} = ChannelService.getInstance();
