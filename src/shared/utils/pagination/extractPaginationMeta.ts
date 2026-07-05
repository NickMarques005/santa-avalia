import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { PaginationMeta } from "@/shared/types/api/pagination.types";

export function extractPaginationMeta<T>(result: PaginatedResult<T> | undefined): PaginationMeta | undefined {
  if (!result) return undefined;
  return {
    page: result.page,
    limit: result.limit,
    total: result.total,
    totalPages: Math.ceil(result.total / result.limit),
  };
}