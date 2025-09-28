import auth from './auth';
import { LangDictionaryEnum } from 'locales/dictionary';

export default {
  ...auth,
  [LangDictionaryEnum.NOT_FOUND_TITLE]: 'Pagina non trovata!',
  [LangDictionaryEnum.NOT_FOUND_SUBTITLE]:
    "Ci dispiace ma non riusciamo a trovare la pagina richiesta L'URL potrebbe essere sbagliato?",
  [LangDictionaryEnum.TABLE_ROWS_PER_PAGE]: 'Righe per pagina',
  [LangDictionaryEnum.TABLE_DISPLAYED_ROWS]: 'di',
  [LangDictionaryEnum.SEARCH_SELECT_PLACEHOLDER]: 'Ricerca...',
  [LangDictionaryEnum.INPUT_ERROR_INVALID_PSW]: 'La password inserita non è valida.',
  [LangDictionaryEnum.TABLESEARCHABLESELECT_PLACEHOLDER]: 'Ricerca...',
  [LangDictionaryEnum.UPLOAD_ERROR_INVALID_EXTENSION]: 'Estensione non valida',
  [LangDictionaryEnum.UPLOAD_ERROR_TOO_LARGE]: 'File troppo largo',
  [LangDictionaryEnum.UPLOAD_LABEL_EXTENSION]: 'Estensione: ',
  [LangDictionaryEnum.UPLOAD_LABEL_MAX_SIZE]: 'Max',
  [LangDictionaryEnum.ERROR_EMAIL_FORMAT]: 'Il formato della Email è errato',
  [LangDictionaryEnum.CHANGE_PWD_OK_MESSAGE]: 'Password modificata con successo',
  [LangDictionaryEnum.CHANGE_PWD_KO_MESSAGE]:
    'Si è verificato un problema durante la modifica della password',
} as Record<LangDictionaryEnum, string>;
