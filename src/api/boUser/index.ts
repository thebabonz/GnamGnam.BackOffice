import instance from 'api/client';
import { Paginated } from 'types/common';
import { BoUserCmp } from 'types/user';
import { BoUserPaginatedRequest } from './types';

export function get(pq: BoUserPaginatedRequest): Promise<Paginated<BoUserCmp>> {
  return instance.post(`userbo/get`, pq).then((res) => {
    return res.data;
  });
}

export function getSingle(id: string): Promise<BoUserCmp> {
  return instance.get(`userbo/${id}`).then((res: any) => {
    return res.data;
  });
}

export function edit(id: string, bd: BoUserCmp): Promise<Partial<BoUserCmp>> {
  return instance.put(`userbo/${id}`, bd).then((res: any) => {
    return res.data;
  });
}

export function add(newUser: BoUserCmp): Promise<BoUserCmp> {
  return instance.post(`userbo`, newUser).then((res: any) => {
    return res.data;
  });
}

export function del(id: string): Promise<any> {
  return instance.delete(`userbo/${id}`).then((res: any) => {
    return res.data;
  });
}
