import { LangDictionaryEnum } from 'src/locales';

export type BoUserCmpType = {
  id: string;
  name: string;
  surname: string;
  email: string;
  role: BoUserRoleEnum | null;
};

export type BoUserType = BoUserCmpType & {};

export enum BoUserRoleEnum {
  USER = 'bo_user',
  ADMIN = 'bo_admin',
  SUPER_ADMIN = 'bo_superadmin',
  SUPER_ADMIN_DEV = 'bo_superadmin_dev',
}

export const BO_USER_ROLES_LABELS: Record<BoUserRoleEnum, LangDictionaryEnum> = {
  [BoUserRoleEnum.USER]: LangDictionaryEnum.BO_USER_ROLE_USER,
  [BoUserRoleEnum.ADMIN]: LangDictionaryEnum.BO_USER_ROLE_ADMIN,
  [BoUserRoleEnum.SUPER_ADMIN]: LangDictionaryEnum.BO_USER_ROLE_SUPER_ADMIN,
  [BoUserRoleEnum.SUPER_ADMIN_DEV]: LangDictionaryEnum.BO_USER_ROLE_SUPER_ADMIN_DEV,
};

export const BO_USER_ROLES_NUM: Record<BoUserRoleEnum, number> = {
  [BoUserRoleEnum.USER]: 18,
  [BoUserRoleEnum.ADMIN]: 36,
  [BoUserRoleEnum.SUPER_ADMIN]: 64,
  [BoUserRoleEnum.SUPER_ADMIN_DEV]: 128,
};
