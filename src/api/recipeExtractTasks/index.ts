import type { Paginated } from 'src/types/common';
import type { RecipeExtractTaskPaginatedRequest } from './types';
import type { RecipeExtractTaskVM, RecipeExtractTaskCmpVM } from 'src/types/recipeExtractTasks';

import instance from 'src/api/client';

export function get(pq: RecipeExtractTaskPaginatedRequest): Promise<Paginated<RecipeExtractTaskCmpVM>> {
  return instance.post(`recipe-extract-tasks/get`, pq).then((res) => res.data);
}

export function getSingle(id: string): Promise<RecipeExtractTaskVM> {
  return instance
    .get(`recipe-extract-tasks/${id}`)
    .then((res: any) => res.data)
    .catch((err: any) => {
      // Something is Wrong
    });
}

export function edit(id: string, bd: RecipeExtractTaskVM): Promise<Partial<RecipeExtractTaskVM>> {
  return instance.put(`recipe-extract-tasks/${id}`, bd).then((res: any) => res.data);
}

export function del(id: string): Promise<any> {
  return instance.delete(`recipe-extract-tasks/${id}`).then((res: any) => res.data);
}
