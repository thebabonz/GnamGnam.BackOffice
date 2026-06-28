import type { Paginated } from 'src/types/common';
import type { RecipePaginatedRequest } from './types';

import instance from 'src/api/client';
import { RecipeCmpType } from 'src/types/recipes';

export function get(pq: RecipePaginatedRequest): Promise<Paginated<RecipeCmpType>> {
  return instance.post(`recipes/get`, pq).then((res) => res.data);
}
