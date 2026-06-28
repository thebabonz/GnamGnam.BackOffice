import { i18n, LangDictionaryEnum } from 'src/locales';

export function getErrorMessage(error: any): string {
  if (error.response) {
    if (error.response.data.errorCode != null) {
      return errors[i18n.t(LangDictionaryEnum.ERROR_CODE_00002)];
    } else {
      return error.response.data.message;
    }
  } else if (error.request) {
    return 'Network error';
  } else {
    return error.message;
  }
}

const errors: Record<string, LangDictionaryEnum> = {
  '1': LangDictionaryEnum.ERROR_CODE_00001,
  '2': LangDictionaryEnum.ERROR_CODE_00002,
  '100': LangDictionaryEnum.ERROR_CODE_00100,
  '101': LangDictionaryEnum.ERROR_CODE_00101,
  '200': LangDictionaryEnum.ERROR_CODE_00200,
  '201': LangDictionaryEnum.ERROR_CODE_00201,
  '202': LangDictionaryEnum.ERROR_CODE_00202,
  '203': LangDictionaryEnum.ERROR_CODE_00203,
};
