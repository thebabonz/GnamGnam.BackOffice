import type { ThemeSettingsType } from 'src/design';
import type { ThemeColorPreset } from 'src/design/theme/with-settings';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type StateType = ThemeSettingsType & {
  setDirection: (dir: 'rtl' | 'ltr') => void;
  setPrimaryColor: (clr?: 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red' | string) => void;
  setNavLayout: (layout?: 'vertical' | 'horizontal' | 'mini') => void;
};

export const useSettingsStore = create(
  persist<StateType>(
    (set, get) => ({
      mode: 'light',
      direction: 'ltr',
      compactLayout: false,
      contrast: 'default',
      primaryColor: 'default',
      navLayout: 'vertical',
      navColor: 'integrate',
      isNavHorizontal: () => get().navLayout == 'horizontal',
      isNavMini: () => get().navLayout == 'mini',
      isNavVertical: () => get().navLayout == 'vertical',
      setDirection: (dir: 'rtl' | 'ltr') =>
        set(() => ({
          direction: dir,
        })),
      setPrimaryColor: (clr?: ThemeColorPreset) =>
        set(() => ({
          primaryColor: clr != null && clr !== '' ? clr : 'default',
        })),
      setNavLayout: (layout?: 'vertical' | 'horizontal' | 'mini') =>
        set(() => ({
          navLayout: layout,
        })),
    }),
    {
      name: 'settings',
      partialize: ({ ...state }) => ({
        ...state,
      }),
    }
  )
);
