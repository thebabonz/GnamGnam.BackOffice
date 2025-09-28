import { LangDictionaryEnum } from 'locales/dictionary';

export default {
  [LangDictionaryEnum.LOGIN_TITLE]: 'Login',
  [LangDictionaryEnum.LOGIN_LABEL_PASSWORD]: 'Password',
  [LangDictionaryEnum.LOGIN_LABEL_EMAIL]: 'Email',
  [LangDictionaryEnum.LOGIN_FIELD_EMAIL]: 'Indirizzo Email errato',
  [LangDictionaryEnum.LOGIN_FIELD_PASSWORD]: 'Password errata',
  [LangDictionaryEnum.LOGIN_LINK_FORGOT_PASSWORD]: 'Password dimenticata?',
  [LangDictionaryEnum.LOGIN_BUTTON_LOGIN]: 'Login',
  [LangDictionaryEnum.LOGIN_LANDING_TEXT]: 'Ciao, bentornato',
  [LangDictionaryEnum.FORGOT_PSW_TITLE]: 'Hai dimenticato la tua password?',
  [LangDictionaryEnum.FORGOT_PSW_SUBTITLE]:
    "Per favore inserisci l'lindirizzo email associato al tuo account e verrà inviato un link per reimpostare la tua password.",
  [LangDictionaryEnum.FORGOT_PSW_FIELD_EMAIL]: 'Indirizzo email',
  [LangDictionaryEnum.FORGOT_PSW_BUTTON_SEND]: 'Invia',
  [LangDictionaryEnum.FORGOT_PSW_LINK_LOGIN]: 'Ritorna al login',
  [LangDictionaryEnum.FORGOT_PSW_SENT_TITLE]: 'Email inviata',
  [LangDictionaryEnum.FORGOT_PSW_SENT_SUBTITLE]:
    'Se la mail è associata ad un account riceverai una mail.',
  [LangDictionaryEnum.FORGOT_PSW_SENT_LINK_RESEND]: 'Reinvia',
  [LangDictionaryEnum.RESET_PSW_TITLE]: 'Reimposta la password',
  [LangDictionaryEnum.RESET_PSW_SUBTITLE]: 'Imposta una nuova password',
  [LangDictionaryEnum.RESET_PSW_FIELD_PSW]: 'Nuova password',
  [LangDictionaryEnum.RESET_PSW_FIELD_PSW_CONFIRM]: 'Conferma nuova password',
  [LangDictionaryEnum.RESET_PSW_BUTTON_SEND]: 'Invia',
  [LangDictionaryEnum.RESET_PSW_DONE_TITLE]: 'Password reimportata',
  [LangDictionaryEnum.RESET_PSW_DONE_SUBTITLE]: "Torna al login per effettuare all'accesso",
  [LangDictionaryEnum.RESET_PSW_DONE_LINK_LOGIN]: 'Ritorna al login',
  [LangDictionaryEnum.CHANGE_TMP_PWD_TITLE]: 'Imposta la password',
  [LangDictionaryEnum.CHANGE_TMP_PWD_SUBTITLE]:
    'La password associata al tuo account è una password temporanea, per favore inseriscine una nuova.',
  [LangDictionaryEnum.CHANGE_TMP_PWD_FIELD_PSW]: 'Nuova password',
  [LangDictionaryEnum.CHANGE_TMP_PWD_BUTTON_SEND]: 'Invia',
  [LangDictionaryEnum.CHANGE_TMP_PWD_DONE_TITLE]: 'Password impostata correttamente',
  [LangDictionaryEnum.CHANGE_TMP_PWD_DONE_SUBTITLE]: "Torna al login per effettuare l'accesso",
  [LangDictionaryEnum.CHANGE_TMP_PWD_DONE_LINK_LOGIN]: 'Ritorna al login',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_REQUIRED]: 'Per favore inserisci la nuova password',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_REQUIRED]: 'Per favore conferma la password',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_MUST_MATCH]: 'Le password devono corrispondere',
  [LangDictionaryEnum.ERROR_NEW_PASSWORD_EQUAL_NEW_PASSWORD]:
    'La nuova password non può essere uguale alla vecchia password',
} as Record<LangDictionaryEnum, string>;
