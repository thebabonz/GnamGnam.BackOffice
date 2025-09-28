export type BasePaginatedRequestType = {
  // TODO: Implementare il GetAll (gestione client-side)
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: 'ASC' | 'DESC';
  search?: string;
  getAll?: boolean;
};
