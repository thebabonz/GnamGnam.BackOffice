import { LangDictionaryEnum } from '../types';

export default {
  // Generic errors
  [LangDictionaryEnum.ERROR_CODE_00001]: 'Application error.', // "Errore dell'applicativo. Contattare l'assistenza"
  [LangDictionaryEnum.ERROR_CODE_00002]: 'Inserted code is expired', // "Inserted code is expired"
  [LangDictionaryEnum.ERROR_CODE_00003]: 'Inserted code is not valid', // "Inserted code is not valid"
  [LangDictionaryEnum.ERROR_CODE_00004]: 'Network error: Web server is down', // "Network error: web server is down"

  // Login errors
  [LangDictionaryEnum.ERROR_CODE_00100]: 'The entered credentials are incorrect',
  [LangDictionaryEnum.ERROR_CODE_00101]: 'Email is not validated', // "Email {email} is not validated"
  [LangDictionaryEnum.ERROR_CODE_00106]: 'Origin is missed', // "Origin is missed"

  // Edit profile errors
  [LangDictionaryEnum.ERROR_CODE_00200]: 'The password inserted for user is wrong', // "The password inserted for user is wrong"
  [LangDictionaryEnum.ERROR_CODE_00201]: 'Old phone for user is not validated', // "Old phone for user is not validated"
  [LangDictionaryEnum.ERROR_CODE_00202]: 'Old email for user is not validated', // "Old email for user is not validated"
  [LangDictionaryEnum.ERROR_CODE_00203]: 'This email already exists', // "This email already exists"
} as Record<LangDictionaryEnum, string>;
