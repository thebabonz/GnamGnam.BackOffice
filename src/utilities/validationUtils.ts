import { string } from 'yup';

import { LangDictionaryEnum } from 'src/locales';

export const passwordSchema = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) =>
  string().matches(
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\-]).{8,}$/,
    t(LangDictionaryEnum.INPUT_ERROR_INVALID_PSW)
  );
