import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.CHAT_SEARCH_PLACEHOLDER]: 'Cerca chat...',
  [LangDictionaryEnum.CHAT_NEW_CHAT_LABEL]: 'Nuova chat',
  [LangDictionaryEnum.CHAT_TYPE_MESSAGE_PLACEHOLDER]: 'Scrivi un messaggio',
  [LangDictionaryEnum.CHAT_EMPTY_CHAT_TITLE]: 'Buongiorno!',
  [LangDictionaryEnum.CHAT_EMPTY_CHAT_SUBTITLE]: 'Scrivi qualcosa di fantastico...',
  [LangDictionaryEnum.CHAT_CONTACTS_RESULT_LABEL]: 'Risultati',
  [LangDictionaryEnum.CHAT_NOT_FOUND_TITLE]: 'Nessun risultato',
  [LangDictionaryEnum.CHAT_NO_RESULTS_FOR_LABEL]: 'Nessun risultato per',
  [LangDictionaryEnum.CHAT_NO_RESULTS_FOR_SUGGESTION_LABEL]: 'Controlla che non ci siano errori di battitura o prova a usare parole complete.',
  [LangDictionaryEnum.CHAT_ENTER_KEYWORDS_LABEL]: 'Inserisci delle parole chiave, per favore',
} as Record<LangDictionaryEnum, string>;
