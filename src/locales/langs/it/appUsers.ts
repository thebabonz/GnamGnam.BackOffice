import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.MENU_APP_USER_TITLE]: 'Utenti',
  [LangDictionaryEnum.MENU_APP_RECIPE_TITLE]: 'Ricette',
  [LangDictionaryEnum.MENU_APP_RECIPE_EXTRACTION_TASKS_TITLE]: 'Estrazione ricette',
  [LangDictionaryEnum.BREADCRUMB_APP_USER_TITLE_TABLE]: 'Utenti app',
  [LangDictionaryEnum.BREADCRUMB_APP_USER_TITLE_ADD]: 'Nuovo',
  [LangDictionaryEnum.BREADCRUMB_APP_USER_TITLE_EDIT]: 'Modifica',

  [LangDictionaryEnum.APP_USER_FIELD_NAME]: 'Nome',
  [LangDictionaryEnum.APP_USER_FIELD_SURNAME]: 'Cognome',
  [LangDictionaryEnum.APP_USER_FIELD_ROLE]: 'Ruolo',
  [LangDictionaryEnum.APP_USER_FIELD_EMAIL]: 'Email',

  [LangDictionaryEnum.APP_USER_EDIT_BUTTON]: 'Modifica',
  [LangDictionaryEnum.APP_USER_DELETE_BUTTON]: 'Elimina',
  [LangDictionaryEnum.APP_USER_NEW_BUTTON]: 'Nuovo',
  [LangDictionaryEnum.APP_USER_SAVE_BUTTON]: 'Salva',

  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_NAME]: 'Nome',
  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_SURNAME]: 'Cognome',
  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_EMAIL]: 'Email',
  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_ROLE]: 'Ruolo',

  [LangDictionaryEnum.APP_USER_SECTION_TITLE_NEW]: 'Nuovo utente',
  [LangDictionaryEnum.APP_USER_SECTION_TITLE_EDIT]: 'Modifica utente',

  [LangDictionaryEnum.APP_USER_ERROR_FORM_NAME_REQUIRED]: 'Per favore inserisci il nome',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_ROLE_REQUIRED]: 'Per favore seleziona un ruolo',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_SURNAME_REQUIRED]: 'Per favore inserisci il cognome',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_EMAIL_REQUIRED]: 'Per favore inserisci la mail',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_EMAIL_FORMAT]: 'Il formato della mail non è corretto',
} as Record<LangDictionaryEnum, string>;
