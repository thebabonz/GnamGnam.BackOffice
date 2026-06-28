import { LangDictionaryEnum } from '../types';

export default {
  [LangDictionaryEnum.CHAT_SEARCH_PLACEHOLDER]: 'Search chat...',
  [LangDictionaryEnum.CHAT_NEW_CHAT_LABEL]: 'New chat',
  [LangDictionaryEnum.CHAT_TYPE_MESSAGE_PLACEHOLDER]: 'Type a message',
  [LangDictionaryEnum.CHAT_EMPTY_CHAT_TITLE]: 'Good morning!',
  [LangDictionaryEnum.CHAT_EMPTY_CHAT_SUBTITLE]: 'Write something awesome...',
  [LangDictionaryEnum.CHAT_CONTACTS_RESULT_LABEL]: 'Contacts',
  [LangDictionaryEnum.CHAT_NOT_FOUND_TITLE]: 'Not found',
  [LangDictionaryEnum.CHAT_NO_RESULTS_FOR_LABEL]: 'No results found for',
  [LangDictionaryEnum.CHAT_NO_RESULTS_FOR_SUGGESTION_LABEL]: 'Try checking for typos or using complete words.',
  [LangDictionaryEnum.CHAT_ENTER_KEYWORDS_LABEL]: 'Please enter keywords',
} as Record<LangDictionaryEnum, string>;
