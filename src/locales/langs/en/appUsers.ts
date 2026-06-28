import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.MENU_APP_USER_TITLE]: 'Users',
  [LangDictionaryEnum.MENU_APP_RECIPE_TITLE]: 'Recipes',
  [LangDictionaryEnum.MENU_APP_RECIPE_EXTRACTION_TASKS_TITLE]: 'Recipe Extraction Tasks',
  [LangDictionaryEnum.BREADCRUMB_APP_USER_TITLE_TABLE]: 'App users',
  [LangDictionaryEnum.BREADCRUMB_APP_USER_TITLE_ADD]: 'New',
  [LangDictionaryEnum.BREADCRUMB_APP_USER_TITLE_EDIT]: 'Edit',

  [LangDictionaryEnum.APP_USER_FIELD_NAME]: 'Name',
  [LangDictionaryEnum.APP_USER_FIELD_SURNAME]: 'Surname',
  [LangDictionaryEnum.APP_USER_FIELD_ROLE]: 'Role',
  [LangDictionaryEnum.APP_USER_FIELD_EMAIL]: 'Email',

  [LangDictionaryEnum.APP_USER_EDIT_BUTTON]: 'Edit',
  [LangDictionaryEnum.APP_USER_DELETE_BUTTON]: 'Delete',
  [LangDictionaryEnum.APP_USER_NEW_BUTTON]: 'New',
  [LangDictionaryEnum.APP_USER_SAVE_BUTTON]: 'Save',

  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_NAME]: 'Name',
  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_SURNAME]: 'Surname',
  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_EMAIL]: 'Email',
  [LangDictionaryEnum.APP_USER_ENTITY_TABLE_ROLE]: 'Role',

  [LangDictionaryEnum.APP_USER_SECTION_TITLE_NEW]: 'New user',
  [LangDictionaryEnum.APP_USER_SECTION_TITLE_EDIT]: 'Edit user',

  [LangDictionaryEnum.APP_USER_ERROR_FORM_NAME_REQUIRED]: 'Please insert name',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_ROLE_REQUIRED]: 'Please insert role',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_SURNAME_REQUIRED]: 'Please insert surname',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_EMAIL_REQUIRED]: 'Please insert email',
  [LangDictionaryEnum.APP_USER_ERROR_FORM_EMAIL_FORMAT]: 'Email format is wrong',
} as Record<LangDictionaryEnum, string>;
