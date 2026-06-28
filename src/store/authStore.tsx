import type { LoggedUserType } from 'src/types/user';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { getUserFromToken } from 'src/utilities/authUtils';

type StateType = {
  isAuth: boolean;
  user: LoggedUserType | null;
  setUser: (user: LoggedUserType) => void;
  accessToken: string | null;
  refreshToken: string | null;
  setToken: (aTkn: string, rTkn: string) => void;
  logout: (forceRedirect?: boolean) => void;
  isPermitted: (role: string[] | string) => boolean;
};

export const useAuthStore = create(
  persist<StateType>(
    (set, get) => ({
      isAuth: false,
      user: null,
      setUser: (user: LoggedUserType) =>
        set(() =>
          // useSettingsStore.getState().setThemeColor(user.companyPrimaryColor);
          ({ user: { ...get().user, ...user } })
        ),
      accessToken: null,
      refreshToken: null,
      setToken: (aTkn: string, rTkn: string) =>
        set(() => {
          const u = getUserFromToken(aTkn);

          // useSettingsStore.getState().setThemeColor(u.companyPrimaryColor);

          return {
            user: u,
            isAuth: aTkn != null && rTkn != null,
            accessToken: aTkn,
            refreshToken: rTkn,
          };
        }),
      logout: (forceRedirect = false) =>
        set(() => {
          if (forceRedirect) {
            // window.location.replace(useAppStore.getState().settings?.redirectUrl ?? '');
          }
          return {
            user: null,
            isAuth: false,
            accessToken: null,
            refreshToken: null,
            onLogoutRedirect: forceRedirect,
          };
        }),
      isPermitted: (role: string[] | string) => {
        // TODO: gestire i permessi delle pagine in base al progetto
        const userRole = get().user?.role;
        if (userRole == null) return false;

        if (Array.isArray(role)) {
          return role?.includes(userRole) ?? false;
        } else {
          return role == userRole;
        }
      },
    }),
    {
      name: 'auth',
      partialize: ({ ...state }) => ({
        ...state,
      }),
    }
  )
);
