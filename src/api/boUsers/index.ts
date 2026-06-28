import type { Paginated } from 'src/types/common';
import type { BoUserPaginatedRequestType } from './types';
import type { BoUserType, BoUserCmpType } from 'src/types/boUsers';

import instance from 'src/api/client';

export function get(pq: BoUserPaginatedRequestType): Promise<Paginated<BoUserCmpType>> {
  return instance.post(`bo-users/get`, pq).then((res) => res.data);
}

export function getSingle(id: string): Promise<BoUserType> {
  return instance.get(`bo-users/${id}`).then((res: any) => res.data);
}

export function edit(id: string, bd: BoUserType): Promise<Partial<BoUserType>> {
  return instance.put(`bo-users/${id}`, bd).then((res: any) => res.data);
}

export function add(newUser: BoUserType): Promise<BoUserType> {
  return instance.post(`bo-users`, newUser).then((res: any) => res.data);
}

export function del(id: string): Promise<any> {
  return instance.delete(`bo-users/${id}`);
}
