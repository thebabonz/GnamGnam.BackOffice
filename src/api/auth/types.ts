import { UserType } from 'types/user';

export type TokenResponse = {
  signInOk: boolean;
  accessToken: string;
  refreshToken: string;
  userData: UserType;
};
