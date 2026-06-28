import type { LangCode } from './locales-config';

import dayjs from 'dayjs';
import { useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

// import { useSettingsContext } from 'src/components/settings';
import { useSettingsStore } from 'src/store/settingsStore';

import { allLangs, defaultLang } from './config-lang';
import { fallbackLng, getCurrentLang } from './locales-config';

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
  const settings = useSettingsStore();

  const { t, i18n, ready } = useTranslation();

  const currentLang = getCurrentLang(i18n.resolvedLanguage);

  useEffect(() => {
    handleChangeLang(currentLang.value);
  }, [currentLang]);

  const updateDirection = useCallback(
    (lang: LangCode) => {
      settings.setDirection(i18n.dir(lang));
    },
    [i18n, settings]
  );

  const updateDayjsLocale = useCallback((lang: LangCode) => {
    const updatedLang = getCurrentLang(lang);
    dayjs.locale(updatedLang.adapterLocale);
  }, []);

  const handleChangeLang = useCallback(
    async (lang: LangCode) => {
      try {
        const changeLangPromise = i18n.changeLanguage(lang);

        // toast.promise(changeLangPromise, {
        //   loading: tMessages('languageSwitch.loading'),
        //   success: () => tMessages('languageSwitch.success'),
        //   error: () => tMessages('languageSwitch.error'),
        // });

        await changeLangPromise;

        updateDirection(lang);
        updateDayjsLocale(lang);
      } catch (error) {
        console.error(error);
      }
    },
    [i18n, t, updateDayjsLocale, updateDirection]
  );

  const handleResetLang = useCallback(() => {
    handleChangeLang(fallbackLng);
  }, [handleChangeLang]);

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

  const formatDateTime = (str: string) =>
    genericFormatDateTime(str, {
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

  const formatDate = (str: string) =>
    genericFormatDateTime(str, {
      //weekday: 'long',
      year: 'numeric',
      // month: 'long',
      month: 'numeric',
      day: 'numeric',
    });

  const formatTime = (str: string) =>
    genericFormatDateTime(str, {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      // hour12: false,
    });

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
    ready,
    t: tWithPlaceholders,
    format: {
      fDateTime: (str: string) => formatDateTime(str),
      fDate: (str: string) => formatDate(str),
      fTime: (str: string) => formatTime(str),
      fDataSize: (str: string | number | null | undefined) => fDataSize(str),
    },
    i18n,
    currentLang,
    onChangeLang: handleChangeLang,
    onResetLang: handleResetLang,
  };
}

// ----------------------------------------------------------------------

export function useLocaleDirectionSync() {
  const { i18n, currentLang } = useTranslate();
  const settings = useSettingsStore();

  const handleSync = useCallback(async () => {
    const selectedLang = currentLang.value;
    const i18nDir = i18n.dir(selectedLang);

    if (document.dir !== i18nDir) {
      document.dir = i18nDir;
    }

    if (settings.direction !== i18nDir) {
      settings.setDirection(i18nDir);
    }

    if (i18n.resolvedLanguage !== selectedLang) {
      await i18n.changeLanguage(selectedLang);
    }
  }, [currentLang.value, i18n, settings]);

  useEffect(() => {
    handleSync();
  }, [handleSync]);

  return null;
}
