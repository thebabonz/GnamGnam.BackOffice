import { UserType } from 'types/user';
import { getUserFromToken } from 'utilities/authUtils';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type StateType = {
  themeStretch: boolean;
  themeMode: 'light' | 'dark';
  themeDirection: 'rtl' | 'ltr';
  themeContrast: 'default' | 'bold';
  themeLayout: 'vertical' | 'horizontal' | 'mini';
  themeColorPresets: 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red' | string;
  setThemeColor: (clr?: 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red' | string) => void;
  setThemeLayout: (layout?: 'vertical' | 'horizontal' | 'mini') => void;
};

export const useSettingsStore = create(
  persist<StateType>(
    (set, get) => ({
      themeStretch: false,
      themeMode: 'light',
      themeDirection: 'ltr',
      themeContrast: 'default',
      themeLayout: 'vertical',
      themeColorPresets: 'cyan',
      setThemeColor: (clr?: 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red' | string) =>
        set(() => {
          return {
            themeColorPresets: clr != null && clr !== '' ? clr : 'default',
          };
        }),
        setThemeLayout: (layout?: 'vertical' | 'horizontal' | 'mini') =>
          set(() => {
            return {
              themeLayout: layout,
            };
          }),
    }),
    {
      name: 'settings',
      partialize: ({ ...state }) => ({
        ...state,
      }),
    },
  ),
);
