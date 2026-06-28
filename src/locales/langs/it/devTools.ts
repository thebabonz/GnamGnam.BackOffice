import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.MENU_DEVTOOLS_TITLE]: 'DevTools',
  [LangDictionaryEnum.MENU_DB_TITLE]: 'Database',

  [LangDictionaryEnum.DEVTOOLS_DB_CARD_TITLE]: 'Stato database',
  [LangDictionaryEnum.DEVTOOLS_DB_LABEL_ALIGNED]: 'DB allineato',
  [LangDictionaryEnum.DEVTOOLS_DB_LABEL_PENDING]: 'Il db è indietro di {count} migrazioni.',
  [LangDictionaryEnum.DEVTOOLS_DB_BTN_ALIGN_LABEL]: 'Allinea',
} as Record<LangDictionaryEnum, string>;
