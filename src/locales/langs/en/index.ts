import auth from './auth';
import { LangDictionaryEnum } from 'locales/dictionary';

export default {
  ...auth,
  [LangDictionaryEnum.NOT_FOUND_TITLE]: 'Sorry, Page Not Found!',
  [LangDictionaryEnum.NOT_FOUND_SUBTITLE]:
    'Sorry, we couldn’t find the page you’re looking for. Perhaps you’ve mistyped the URL? Be sure to check your spelling.',
  [LangDictionaryEnum.TABLE_ROWS_PER_PAGE]: 'Rows per page',
  [LangDictionaryEnum.TABLE_DISPLAYED_ROWS]: 'of',
  [LangDictionaryEnum.SEARCH_SELECT_PLACEHOLDER]: 'Search...',
  [LangDictionaryEnum.INPUT_ERROR_INVALID_PSW]: 'Invalid password',
  [LangDictionaryEnum.TABLESEARCHABLESELECT_PLACEHOLDER]: 'Search...',
  [LangDictionaryEnum.UPLOAD_ERROR_INVALID_EXTENSION]: 'Invalid extension',
  [LangDictionaryEnum.UPLOAD_ERROR_TOO_LARGE]: 'File too large',
  [LangDictionaryEnum.UPLOAD_LABEL_EXTENSION]: 'Extension: ',
  [LangDictionaryEnum.UPLOAD_LABEL_MAX_SIZE]: 'Max',
  [LangDictionaryEnum.ERROR_EMAIL_FORMAT]: 'Email is not in a correct format',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_REQUIRED]: 'Please insert the new password',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_REQUIRED]: 'Please confirm the password',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_MUST_MATCH]: 'Passwords must match',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_EQUAL_NEW_PASSWORD]:
    'New password and new password can not be the same',
  [LangDictionaryEnum.CHANGE_PWD_OK_MESSAGE]: 'Password modified with success',
  [LangDictionaryEnum.CHANGE_PWD_KO_MESSAGE]: 'An error occurred during password update',
} as Record<LangDictionaryEnum, string>;
