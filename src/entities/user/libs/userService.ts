import { axiosAuth } from "@/shared";
import {
  ICurrentUser,
  IFriend,
  IUpdateContactCurrentUser,
  IUpdateCurrentUser,
} from "../types";
import { EUserEndpoints } from "../utils/endpoints";
import { EServerEndpoints } from "@/entities/server/utils/endpoints";

class UserService {
  private static instance: UserService;

  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }

    return UserService.instance;
  }

  public async getCurrentUser(): Promise<ICurrentUser> {
    const { data } = await axiosAuth.get<ICurrentUser>(
      EUserEndpoints.CURRENT_USER
    );

    return data;
  }

  public async leaveServer({ serverId }: { serverId: string }) {
    return await axiosAuth.delete(
      `${EUserEndpoints.CURRENT_USER}/${EServerEndpoints.SERVER}/${serverId}`
    );
  }

  public async updateUserInfo(
    requestDto: IUpdateCurrentUser
  ): Promise<ICurrentUser> {
    const { data } = await axiosAuth.put<ICurrentUser>(
      EUserEndpoints.CURRENT_USER,
      { ...requestDto }
    );

    return data;
  }

  public async updateUserMainInfo(
    requestDto: IUpdateContactCurrentUser
  ): Promise<ICurrentUser> {
    const { data } = await axiosAuth.patch<ICurrentUser>(
      EUserEndpoints.CURRENT_USER,
      { ...requestDto }
    );

    return data;
  }

  public async getAllFriends(): Promise<Array<IFriend>> {
    const { data } = await axiosAuth.get<Array<IFriend>>(
      `${EUserEndpoints.CURRENT_USER}/friends`
    );

    return data;
  }
}

export const {
  getCurrentUser,
  getAllFriends,
  updateUserInfo,
  updateUserMainInfo,
  leaveServer,
} = UserService.getInstance();
