export type UserType = {
  id: string;
  name: string;
  surname: string;
  email: string;
  hasTemporaryPsw: boolean;
  role: string;
};

export type BoUserCmp = {
  id: string;
  email: string;
  role: UserRoleEnum | null;
};

export type AppUserCmp = {
  id: string;
  name: string;
  surname: string;
  email: string;
};

export type AppUser = AppUserCmp & {};

export enum UserRoleEnum {
  CONSULTANT = 'bo_consultant',
  USER = 'bo_user',
  ADMIN = 'bo_admin',
  SUPER_ADMIN = 'bo_superadmin',
  SUPER_ADMIN_DEV = 'bo_superadmin_dev',
}

export const USER_ROLES_LABELS = {
  [UserRoleEnum.USER]: 'Utente',
  [UserRoleEnum.ADMIN]: 'Admin',
  [UserRoleEnum.SUPER_ADMIN]: 'Super Admin',
  [UserRoleEnum.SUPER_ADMIN_DEV]: 'Super Admin Dev',
};
