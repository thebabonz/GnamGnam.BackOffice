import { LangDictionaryEnum } from 'locales';
import { string } from 'yup';

export const passwordSchema = (
  t: (s: string, placeholders?: Record<string, string | number>) => string,
) => {
  return string().matches(
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\-]).{8,}$/,
    t(LangDictionaryEnum.INPUT_ERROR_INVALID_PSW),
  );
};
