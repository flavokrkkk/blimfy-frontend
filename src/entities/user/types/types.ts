export interface ICurrentUser {
  id: string;
  username: string;
  email: string;
  verified: boolean;
  globalName: string;
  avatar: string;
  bannerColor: string;
  createdDate: string;
  token: string;
}

export interface IUpdateCurrentUser {
  globalName: string;
  avatar: string;
  bannerColor: string;
}

export interface IUpdateContactCurrentUser {
  username: string;
  password: string;
}

export interface IFriend {
  id: string;
  fromId: string;
  to: {
    id: string;
    username: string;
    email: string;
    verified: boolean;
    globalName: string;
    avatar: string;
    bannerColor: string;
    createdDate: string;
    token: string;
  };
}
