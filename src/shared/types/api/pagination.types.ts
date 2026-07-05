export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages?: number;
}

export interface PaginatedResponse<
  T,
  TMeta extends PaginationMeta = PaginationMeta,
> {
  success: boolean;
  data?: T[];
  meta?: TMeta;
  message?: string;
  error?: string;
}

export interface PaginatedResult<T, TMeta = undefined> {
  data: T[];
  hasMore: boolean;
  nextPage?: number;
  page: number;
  limit: number;
  total: number;
  meta?: TMeta;
}