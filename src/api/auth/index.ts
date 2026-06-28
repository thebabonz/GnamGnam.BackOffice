import type { TokenResponse } from './types';
import type { LoggedUserType } from 'src/types/user';

import { useAuthStore } from 'src/store/authStore';

import client from '../client';

export function login(email: string, password: string): Promise<TokenResponse> {
  return client.post('auth/login', { email, password }).then((res) => res.data);
}

export function getUserData(): Promise<LoggedUserType> {
  return client.get('auth/user-data').then((res) => res.data);
}

export function setCustomPassword(newPsw: string): Promise<TokenResponse> {
  return client.post('auth/set-custom-password', { newPassword: newPsw }).then((res) => res.data);
}

export function forgotPassword(email: string): Promise<void> {
  return client.post('auth/forgot-password', { email });
}

export function resetPassword(token: string, newPsw: string): Promise<TokenResponse> {
  return client.post('auth/reset-password', { token, newPassword: newPsw }).then((res) => res.data);
}

export function changePassword(oldPws: string, newPsw: string): Promise<TokenResponse> {
  return client.post('auth/change-password', { oldPassword: oldPws, newPassword: newPsw }).then((res) => res.data);
}

export const refreshTokenUrl = 'auth/refresh-token';
export function refreshAccessToken(): Promise<TokenResponse> {
  const { accessToken, refreshToken, setToken, setUser } = useAuthStore.getState();
  return client.post(refreshTokenUrl, { accessToken, refreshToken }).then((res) => {
    const data: TokenResponse = res.data;
    setToken(data.accessToken, data.refreshToken);
    setUser(data.userData);
    return res.data;
  });
}
