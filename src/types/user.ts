import type { BoUserRoleEnum } from './boUsers';

export type LoggedUserType = {
  id: string;
  name: string;
  surname: string;
  fullName: string;
  email: string;
  companyId: string;
  hasTemporaryPsw: boolean;
  role: BoUserRoleEnum;
};
