export type Paginated<T> = {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  content: T[];
};

export type FileRefType = {
  id: string | undefined;
  content: string | undefined;
  preview: string | undefined;
};

export const DEBOUNCE_MS_VALUE = 500;
