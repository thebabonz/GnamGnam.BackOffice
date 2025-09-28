import { UserType } from 'types/user';
import { getUserFromToken } from 'utilities/authUtils';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type StateType = {
  isAuth: boolean;
  user: UserType | null;
  setUser: (user: UserType) => void;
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
      setUser: (user: UserType) =>
        set(() => {
          // useSettingsStore.getState().setThemeColor(user.companyPrimaryColor);
          return { user: { ...get().user, ...user } };
        }),
      accessToken: null,
      refreshToken: null,
      setToken: (aTkn: string, rTkn: string) =>
        set(() => {
          const u = getUserFromToken(aTkn);

          // useSettingsStore.getState().setThemeColor(u.companyPrimaryColor);

          console.log('Logged user', u);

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
            // eslint-disable-next-line no-undef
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
    },
  ),
);
