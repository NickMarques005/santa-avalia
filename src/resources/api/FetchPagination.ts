import {
  PaginatedResponse,
  PaginatedResult,
} from "@/shared/types/api/pagination.types";
import { makeRequest } from "./MakeRequest";

interface FetchPaginationArgs {
  endpoint: string;
  query: Record<string, unknown>;
}

export async function fetchPagination<T, TMeta = undefined>({
  endpoint,
  query,
}: FetchPaginationArgs): Promise<PaginatedResult<T, TMeta>> {
  const payload = await makeRequest<PaginatedResponse<T>>({
    endpoint,
    method: "GET",
    queryParams: query as NonNullable<Parameters<typeof makeRequest>[0]["queryParams"]>,
  });

  if (!payload || !payload.success) {
    const err =
      (payload && (payload.error || payload.message)) || "Erro na requisição";
    throw new Error(String(err));
  }

  const data = payload.data ?? [];
  const rawMeta = payload.meta ?? {
    page: (query.page as number) ?? 1,
    limit: (query.limit as number) ?? data.length,
    total: data.length,
  };

  const { page, limit, total, totalPages: _tp, ...extraMeta } =
    rawMeta as { page: number; limit: number; total: number; totalPages?: number } & Record<string, unknown>;
  const hasMore = page * limit < total;

  return {
    data,
    hasMore,
    nextPage: hasMore ? page + 1 : undefined,
    page,
    limit,
    total,
    // Passa campos extras do meta (ex: counts) quando presentes; undefined caso contrário
    meta: (Object.keys(extraMeta).length > 0 ? extraMeta : undefined) as
      TMeta extends undefined ? undefined : TMeta,
  };
}