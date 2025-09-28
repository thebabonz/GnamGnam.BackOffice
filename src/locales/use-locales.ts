import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

// import { localStorageGetItem } from 'src/utils/storage-available';

import { allLangs, defaultLang } from './config-lang';
// import { useSettingsStore } from 'store/settingsStore';

// ----------------------------------------------------------------------

export function useLocales() {
  // const langStorage = localStorageGetItem('i18nextLng');
  //
  // const currentLang = allLangs.find((lang) => lang.value === langStorage) || defaultLang;
  const currentLang = defaultLang;

  return {
    allLangs,
    currentLang,
  };
}

// ----------------------------------------------------------------------

export function useTranslate() {
  const { t, i18n, ready } = useTranslation();

  // const settings = useSettingsStore();

  const onChangeLang = useCallback(
    (newlang: string) => {
      i18n.changeLanguage(newlang);
      //settings.onChangeDirectionByLang(newlang);
    },
    [
      i18n,
      // , settings
    ],
  );

  function replacePlaceholders(s: string, ph: Record<string, string | number>): string {
    const placeholderRegex = /{([^}]+)}/g;

    return s.replace(placeholderRegex, (_match, key) => {
      if (key in ph) {
        return ph[key] + '';
      }
      return `{${key}}`;
    });
  }

  const tWithPlaceholders = (s: string, placeholders: Record<string, string | number> = {}) => {
    const ret = replacePlaceholders(t(s), placeholders);
    return /* settings.debugTranslations ? `OK_${ret}` : */ ret;
  };

  const genericFormatDateTime = (str: string, format: any) => {
    const dt = new Date(str);

    return t(`{{val, datetime}}`, {
      val: dt, // new Date(Date.UTC(2012, 11, 20, 3, 0, 0)),
      formatParams: {
        val: format,

        // format: {
        //   weekday: 'long',
        //   year: 'numeric',
        //   month: 'long' : 'numberic',
        //   day: 'numeric',
        //   hour: 'numeric',
        //   minute: 'numeric',
        //   second: 'numeric',
        //   hour12: false,
        // }
      },
    });
  };

  const formatDateTime = (str: string) => {
    return genericFormatDateTime(str, {
      //weekday: 'long',
      year: 'numeric',
      // month: 'long',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      // hour12: false,
    });
  };

  const formatDate = (str: string) => {
    return genericFormatDateTime(str, {
      //weekday: 'long',
      year: 'numeric',
      // month: 'long',
      month: 'numeric',
      day: 'numeric',
    });
  };

  const formatTime = (str: string) => {
    return genericFormatDateTime(str, {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      // hour12: false,
    });
  };

  function fDataSize(inputValue: string | number | null | undefined) {
    if (!inputValue) return '';

    if (inputValue === 0) return '0 Bytes';

    const units = ['bytes', 'Kb', 'Mb', 'Gb', 'Tb', 'Pb', 'Eb', 'Zb', 'Yb'];

    const decimal = 2;

    const baseValue = 1024;

    const number = Number(inputValue);

    const index = Math.floor(Math.log(number) / Math.log(baseValue));

    const fm = `${parseFloat((number / baseValue ** index).toFixed(decimal))} ${units[index]}`;

    return fm;
  }

  return {
    t: tWithPlaceholders,
    format: {
      fDateTime: (str: string) => formatDateTime(str),
      fDate: (str: string) => formatDate(str),
      fTime: (str: string) => formatTime(str),
      fDataSize: (str: string | number | null | undefined) => fDataSize(str),
    },
    i18n,
    ready,
    onChangeLang,
  };
}
