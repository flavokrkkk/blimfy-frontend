export interface ISignUpDto {
  email: string;
  username: string;
  password: string;
}

export interface ISignInDto {
  username: string;
  password: string;
}

export interface IAuthResponse {
  token: string;
}
