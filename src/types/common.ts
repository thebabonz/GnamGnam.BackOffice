export type Paginated<T> = {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  content: T[];
};

export type FileRefType = {
  name: string;
  content: string; // MEMO: Base64
};

export const DEBOUNCE_MS_VALUE = 500;
