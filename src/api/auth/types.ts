import type { LoggedUserType } from 'src/types/user';

export type TokenResponse = {
  signInOk: boolean;
  accessToken: string;
  refreshToken: string;
  userData: LoggedUserType;
};
