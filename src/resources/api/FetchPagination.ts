import {
  PaginatedResponse,
  PaginatedResult,
} from "@/shared/types/api/pagination.types";
import { makeRequest } from "./MakeRequest";

interface FetchPaginationArgs {
  endpoint: string;
  query: Record<string, any>;
}

export async function fetchPagination<T>({
  endpoint,
  query,
}: FetchPaginationArgs): Promise<PaginatedResult<T>> {
  const payload = await makeRequest<PaginatedResponse<T>>({
    endpoint,
    method: "GET",
    queryParams: query,
  });

  // payload segue seu Response<T> do backend: { success, data, meta, ... }
  if (!payload || !payload.success) {
    const err =
      (payload && (payload.error || payload.message)) || "Erro na requisição";
    throw new Error(String(err));
  }

  const data = payload.data ?? [];
  const meta = payload.meta ?? {
    page: (query.page as number) ?? 1,
    limit: (query.limit as number) ?? data.length,
    total: data.length,
  };

  const hasMore = meta.page * meta.limit < meta.total;
  return {
    data,
    hasMore,
    nextPage: hasMore ? meta.page + 1 : undefined,
    page: meta.page,
    limit: meta.limit,
    total: meta.total,
  };
}
