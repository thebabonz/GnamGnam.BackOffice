import { useAuthStore } from 'store/authStore';
import client from '../client';
import { TokenResponse } from './types';
import { UserType } from 'types/user';

export function login(email: string, password: string): Promise<TokenResponse> {
  console.log('client', client);
  return client.post('auth/login', { email, password }).then((res) => {
    console.log('login res', res.data);
    return res.data;
  });
}

export function getUserData(): Promise<UserType> {
  return client.get('auth/user-data').then((res) => {
    return res.data;
  });
}

export function setCustomPassword(newPsw: string): Promise<TokenResponse> {
  return client.post('auth/set-custom-password', { newPassword: newPsw }).then((res) => {
    console.log('set-custom-password res', res.data);
    return res.data;
  });
}

export function forgotPassword(email: string): Promise<void> {
  return client.post('auth/forgot-password', { email });
}

export function resetPassword(token: string, newPsw: string): Promise<TokenResponse> {
  return client.post('auth/reset-password', { token, newPassword: newPsw }).then((res) => {
    console.log('reset-password res', res.data);
    return res.data;
  });
}

export function changePassword(oldPws: string, newPsw: string): Promise<TokenResponse> {
  return client
    .post('auth/change-password', { oldPassword: oldPws, newPassword: newPsw })
    .then((res) => {
      console.log('change-password res', res.data);
      return res.data;
    });
}

export const refreshTokenUrl = 'auth/refresh-token';
export function refreshAccessToken(): Promise<TokenResponse> {
  const { accessToken, refreshToken, setToken, setUser } = useAuthStore.getState();
  return client
    .post(refreshTokenUrl, { accessToken: accessToken, refreshToken: refreshToken })
    .then((res) => {
      console.log('refresh-token res', res.data);
      const data: TokenResponse = res.data;
      setToken(data.accessToken, data.refreshToken);
      setUser(data.userData);
      return res.data;
    });
}
