import { ELocalStorageKeys } from "@/shared/libs/utils/localStorageKeys";

class TokenService {
  public setAccessToken(accessToken: string) {
    localStorage.setItem(ELocalStorageKeys.ACCESS_TOKEN, accessToken);
  }

  public deleteAccessToken() {
    localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
  }

  public getAccessToken() {
    return localStorage.getItem(ELocalStorageKeys.ACCESS_TOKEN);
  }
}

export const { deleteAccessToken, getAccessToken, setAccessToken } =
  new TokenService();
