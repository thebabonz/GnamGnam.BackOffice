import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.MENU_BO_USER_TITLE]: 'Users',
  [LangDictionaryEnum.BREADCRUMB_BO_USER_TITLE_TABLE]: 'Backoffice users',
  [LangDictionaryEnum.BREADCRUMB_BO_USER_TITLE_ADD]: 'New',
  [LangDictionaryEnum.BREADCRUMB_BO_USER_TITLE_EDIT]: 'Edit',

  [LangDictionaryEnum.BO_USER_ROLE_USER]: 'User',
  [LangDictionaryEnum.BO_USER_ROLE_ADMIN]: 'Admin',
  [LangDictionaryEnum.BO_USER_ROLE_SUPER_ADMIN]: 'Super admin',
  [LangDictionaryEnum.BO_USER_ROLE_SUPER_ADMIN_DEV]: 'Super admin DEV',

  [LangDictionaryEnum.BO_USER_FIELD_NAME]: 'Name',
  [LangDictionaryEnum.BO_USER_FIELD_SURNAME]: 'Surname',
  [LangDictionaryEnum.BO_USER_FIELD_ROLE]: 'Role',
  [LangDictionaryEnum.BO_USER_FIELD_EMAIL]: 'Email',

  [LangDictionaryEnum.BO_USER_EDIT_BUTTON]: 'Edit',
  [LangDictionaryEnum.BO_USER_DELETE_BUTTON]: 'Delete',
  [LangDictionaryEnum.BO_USER_NEW_BUTTON]: 'New',
  [LangDictionaryEnum.BO_USER_SAVE_BUTTON]: 'Save',

  [LangDictionaryEnum.BO_USER_SECTION_TITLE_NEW]: 'New user',
  [LangDictionaryEnum.BO_USER_SECTION_TITLE_EDIT]: 'Edit user',
} as Record<LangDictionaryEnum, string>;
