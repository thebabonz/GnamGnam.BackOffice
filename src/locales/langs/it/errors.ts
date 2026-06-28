import { LangDictionaryEnum } from '../types';

export default {
  // Errori generici
  [LangDictionaryEnum.ERROR_CODE_00001]: "Errore dell'applicativo. Contattare l'assistenza",
  [LangDictionaryEnum.ERROR_CODE_00002]: 'Il codice inserito è scaduto',
  [LangDictionaryEnum.ERROR_CODE_00003]: 'Il codice inserito non è valido',
  [LangDictionaryEnum.ERROR_CODE_00004]: 'Errore di rete: il server web non è disponibile',

  // Errori di accesso
  [LangDictionaryEnum.ERROR_CODE_00100]: 'Le credenziali inserite non sono corrette',
  [LangDictionaryEnum.ERROR_CODE_00101]: "L'email {email} non è stata convalidata",
  [LangDictionaryEnum.ERROR_CODE_00106]: 'Origine mancante',

  // Errori modifica profilo
  [LangDictionaryEnum.ERROR_CODE_00200]: 'La password inserita per l’utente è errata',
  [LangDictionaryEnum.ERROR_CODE_00201]: "Il vecchio numero di telefono dell'utente non è stato convalidato",
  [LangDictionaryEnum.ERROR_CODE_00202]: "La vecchia email dell'utente non è stata convalidata",
  [LangDictionaryEnum.ERROR_CODE_00203]: 'Questa email esiste già',
} as Record<LangDictionaryEnum, string>;
