import { axiosNoAuth } from "@/shared";
import { IAuthResponse, ISignInDto, ISignUpDto } from "../types/types";
import { EAuthEndpoints } from "../utils/endpoints";

class AuthService {
  private static instance: AuthService;

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }

    return AuthService.instance;
  }

  public async registration(requestDto: ISignUpDto): Promise<IAuthResponse> {
    const { data } = await axiosNoAuth.post<IAuthResponse>(
      EAuthEndpoints.REGISTER,
      { ...requestDto }
    );
    return data;
  }

  public async authorizate(requestDto: ISignInDto): Promise<IAuthResponse> {
    const { data } = await axiosNoAuth.post<IAuthResponse>(
      EAuthEndpoints.LOGIN,
      { ...requestDto }
    );
    return data;
  }
}

export const { registration, authorizate } = AuthService.getInstance();
