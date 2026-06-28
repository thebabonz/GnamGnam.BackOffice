import { LangDictionaryEnum } from 'src/locales';

export type AppUserCmpType = {
  id: string;
  name: string;
  email: string;
  role: AppUserRoleEnum;
  language: LanguageEnum;
};

export type AppUserType = AppUserCmpType & {
  aiToolsEnabled: boolean;
  chatbotEnabled: boolean;
  monthlyCount: number;
};

export enum AppUserRoleEnum {
  USER = 'user',
}

export const APP_USER_ROLES_LABELS: Record<AppUserRoleEnum, LangDictionaryEnum> = {
  [AppUserRoleEnum.USER]: LangDictionaryEnum.BO_USER_ROLE_USER,
};

export enum LanguageEnum {
  ITA = 'IT',
  ENG = 'EN',
}
