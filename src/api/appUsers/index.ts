import type { Paginated } from 'src/types/common';
import type { AppUserPaginatedRequestType } from './types';
import type { AppUserType, AppUserCmpType } from 'src/types/appUsers';

import instance from '../client';

export function get(pq: AppUserPaginatedRequestType): Promise<Paginated<AppUserCmpType>> {
  return instance.post(`app-users/get`, pq).then((res) => res.data);
}

export function getSingle(id: string): Promise<AppUserType> {
  return instance
    .get(`app-users/${id}`)
    .then((res: any) => res.data)
    .catch((err: any) => {
      // Something is Wrong
    });
}

export function edit(id: string, bd: AppUserType): Promise<Partial<AppUserType>> {
  return instance.put(`app-users/${id}`, bd).then((res: any) => res.data);
}

export function add(newUser: AppUserType): Promise<AppUserType> {
  return instance.post(`app-users`, newUser).then((res: any) => res.data);
}

export function del(id: string): Promise<any> {
  return instance.delete(`app-users/${id}`).then((res: any) => res.data);
}
