export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data?: T[];
  meta?: PaginationMeta;
  message?: string;
  error?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  hasMore: boolean;
  nextPage?: number;
  page: number;
  limit: number;
  total: number;
}