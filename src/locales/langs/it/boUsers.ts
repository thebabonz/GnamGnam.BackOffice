import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.MENU_BO_USER_TITLE]: 'Utenti',
  [LangDictionaryEnum.BREADCRUMB_BO_USER_TITLE_TABLE]: 'Utenti backoffice',
  [LangDictionaryEnum.BREADCRUMB_BO_USER_TITLE_ADD]: 'Nuovo',
  [LangDictionaryEnum.BREADCRUMB_BO_USER_TITLE_EDIT]: 'Modifica',

  [LangDictionaryEnum.BO_USER_ROLE_USER]: 'Utente',
  [LangDictionaryEnum.BO_USER_ROLE_ADMIN]: 'Admin',
  [LangDictionaryEnum.BO_USER_ROLE_SUPER_ADMIN]: 'Super admin',
  [LangDictionaryEnum.BO_USER_ROLE_SUPER_ADMIN_DEV]: 'Super admin DEV',

  [LangDictionaryEnum.BO_USER_FIELD_NAME]: 'Nome',
  [LangDictionaryEnum.BO_USER_FIELD_SURNAME]: 'Cognome',
  [LangDictionaryEnum.BO_USER_FIELD_ROLE]: 'Ruolo',
  [LangDictionaryEnum.BO_USER_FIELD_EMAIL]: 'Email',

  [LangDictionaryEnum.BO_USER_EDIT_BUTTON]: 'Modifica',
  [LangDictionaryEnum.BO_USER_DELETE_BUTTON]: 'Elimina',
  [LangDictionaryEnum.BO_USER_NEW_BUTTON]: 'Nuovo',
  [LangDictionaryEnum.BO_USER_SAVE_BUTTON]: 'Salva',

  [LangDictionaryEnum.BO_USER_SECTION_TITLE_NEW]: 'Nuovo utente',
  [LangDictionaryEnum.BO_USER_SECTION_TITLE_EDIT]: 'Modifica utente',
} as Record<LangDictionaryEnum, string>;
