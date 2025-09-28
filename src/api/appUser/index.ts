import instance from 'api/client';
import { Paginated } from 'types/common';
import { AppUser, AppUserCmp } from 'types/user';
import { AppUserPaginatedRequest } from './types';

export function get(pq: AppUserPaginatedRequest): Promise<Paginated<AppUserCmp>> {
  return instance.post(`user/get`, pq).then((res) => {
    return res.data;
  });
}

export function getSingle(id: string): Promise<AppUser> {
  return instance
    .get(`user/${id}`)
    .then((res: any) => {
      return res.data;
    })
    .catch((err: any) => {
      // Something is Wrong
    });
}

export function edit(id: string, bd: AppUser): Promise<Partial<AppUser>> {
  return instance.put(`user/${id}`, bd).then((res: any) => {
    return res.data;
  });
}

export function add(newUser: AppUser): Promise<AppUser> {
  return instance.post(`user`, newUser).then((res: any) => {
    return res.data;
  });
}

export function del(id: string): Promise<any> {
  return instance.delete(`user/${id}`).then((res: any) => {
    return res.data;
  });
}
