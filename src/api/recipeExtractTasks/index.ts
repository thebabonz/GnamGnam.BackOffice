import instance from "api/client";
import { Paginated } from "types/common";
import {
  RecipeExtractTaskCmpVM,
  RecipeExtractTaskVM,
} from "types/recipeExtractTasks";
import { RecipeExtractTaskPaginatedRequest } from "./types";

export function get(
  pq: RecipeExtractTaskPaginatedRequest
): Promise<Paginated<RecipeExtractTaskCmpVM>> {
  return instance.post(`recipe-extract-tasks/get`, pq).then((res) => {
    return res.data;
  });
}

export function getSingle(id: string): Promise<RecipeExtractTaskVM> {
  return instance
    .get(`recipe-extract-tasks/${id}`)
    .then((res: any) => {
      return res.data;
    })
    .catch((err: any) => {
      // Something is Wrong
    });
}

export function edit(
  id: string,
  bd: RecipeExtractTaskVM
): Promise<Partial<RecipeExtractTaskVM>> {
  return instance.put(`recipe-extract-tasks/${id}`, bd).then((res: any) => {
    return res.data;
  });
}

export function del(id: string): Promise<any> {
  return instance.delete(`recipe-extract-tasks/${id}`).then((res: any) => {
    return res.data;
  });
}
