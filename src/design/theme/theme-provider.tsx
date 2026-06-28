import '../global.css';

import type { Theme, ThemeProviderProps as MuiThemeProviderProps } from '@mui/material/styles';
import type {} from './extend-theme-types';
import type { ThemeOptions } from './types';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider as ThemeVarsProvider } from '@mui/material/styles';

// import { useSettingsContext } from 'src/components/settings';
import { useSettingsStore } from 'src/store/settingsStore';

import { createTheme } from './create-theme';
import { Rtl } from './with-settings/right-to-left';

// ----------------------------------------------------------------------

export type ThemeProviderProps = Partial<MuiThemeProviderProps<Theme>> & {
  themeOverrides?: ThemeOptions;
};

export function ThemeProvider({ themeOverrides, children, ...other }: ThemeProviderProps) {
  // const settings = useSettingsContext();

  const settingsStore = useSettingsStore();

  const theme = createTheme({
    settingsState: settingsStore,
    themeOverrides,
  });

  return (
    <ThemeVarsProvider disableTransitionOnChange theme={theme} defaultMode={settingsStore.mode} {...other}>
      <CssBaseline />
      <Rtl direction={settingsStore.direction}>{children}</Rtl>
    </ThemeVarsProvider>
  );
}
