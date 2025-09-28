import axios from 'axios';
// import urlUtils from "utilities/urlUtils";
import settings from '../settings';
import urlUtils from 'utilities/urlUtils';
import { useAuthStore } from 'store/authStore';
import { refreshAccessToken, refreshTokenUrl } from './auth';
import { TokenResponse } from './auth/types';
// import { useAuthStore } from "store/authStore";
// import { useAppStore } from "store/appStore";

const instance = axios.create({
  baseURL: settings.baseUrl,
  timeout: settings.apiTimeoutMs,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    // 'Authorization': 'token <your-token-here> -- https://docs.GitHub.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token'
  },
});

// export function setToken(token: string) {
//   instance.defaults.headers.common.Authorization = `Bearer ${token}`;
// }
//
// export function removeToken() {
//   delete instance.defaults.headers.common.Authorization;
// }
//
// export function setLocationToken(token: string) {
//   instance.defaults.headers.common.Location = `Bearer ${token}`;
// }
//
// export function removeLocationToken() {
//   delete instance.defaults.headers.common.Location;
// }

let lastRefreshAccessTokenCall: Promise<TokenResponse> | undefined | null = null;

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Anything except 2XX goes to here
    const status = error.response?.status || 500;

    const originalRequest = error.config;

    if (error.config.url != refreshTokenUrl) {
      if (status === 401 || (status === 403 && !originalRequest._retry)) {
        originalRequest._retry = true;

        try {
          if (lastRefreshAccessTokenCall == null) {
            // MEMO: Faccio una sola chiamata per il refresh dell'access token.
            lastRefreshAccessTokenCall = refreshAccessToken().finally(
              () => (lastRefreshAccessTokenCall = null),
            );
          }
          const access_token = await lastRefreshAccessTokenCall;
          axios.defaults.headers.common['Authorization'] = 'Bearer ' + access_token;
          return instance(originalRequest);
        } catch (ex) {
          useAuthStore.getState().logout();
        }
      }
    }

    return Promise.reject(error); // Delegate error to calling side
  },
);


instance.interceptors.request.use(
  (config) => {
    const authToken = useAuthStore.getState().accessToken;
    if (authToken != null) {
      config!.headers!.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => {
    Promise.reject(error);
  },
);

export default instance;
