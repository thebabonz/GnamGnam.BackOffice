import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.MENU_DEVTOOLS_TITLE]: 'DevTools',
  [LangDictionaryEnum.MENU_DB_TITLE]: 'Database',

  [LangDictionaryEnum.DEVTOOLS_DB_CARD_TITLE]: 'Database status',
  [LangDictionaryEnum.DEVTOOLS_DB_LABEL_ALIGNED]: 'DB aligned',
  [LangDictionaryEnum.DEVTOOLS_DB_LABEL_PENDING]: 'Db is {count} migrations back.',
  [LangDictionaryEnum.DEVTOOLS_DB_BTN_ALIGN_LABEL]: 'Align',
} as Record<LangDictionaryEnum, string>;
