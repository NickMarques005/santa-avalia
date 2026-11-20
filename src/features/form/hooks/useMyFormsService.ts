import { InfiniteData } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import {
  FormOverviewItem,
  MyFormScope,
  MyFormsCounts,
  MyFormsMeta,
} from "@/features/form/types/form.item.types";
import { useGetMyForms } from "@/features/form/services/useGetMyForms.api";
import { useRetainedValue } from "@/shared/hooks/data/useRetainedValue";

interface UseMyFormsServiceOpts {
  scope?: MyFormScope;
  limit?: number;
  enabled?: boolean;
  sort?: string;
  search?: string;
  status?: string;
  visibility?: string;
  editedByMe?: boolean;
  editingNow?: boolean;
  withOpenRevision?: boolean;
  excludeFormId?: string | null;
}

function flattenPages(
  data?: InfiniteData<PaginatedResult<FormOverviewItem, MyFormsMeta>>,
): FormOverviewItem[] {
  return data?.pages.flatMap((p) => p.data ?? []) ?? [];
}

function extractCounts(
  data?: InfiniteData<PaginatedResult<FormOverviewItem, MyFormsMeta>>,
): MyFormsCounts | undefined {
  return data?.pages[0]?.meta?.counts;
}

// Espelha useMyEventsService — um único endpoint (forms/me) com `scope`,
// já que Todos/Individuais/De Projeto compartilham o shape FormOverviewItem
// (RDN-3G)
export function useMyFormsService({
  scope,
  limit = 12,
  enabled = true,
  sort,
  search,
  status,
  visibility,
  editedByMe,
  editingNow,
  withOpenRevision,
  excludeFormId,
}: UseMyFormsServiceOpts = {}) {
  const formsQuery = useGetMyForms({
    scope,
    limit,
    enabled,
    sort,
    search,
    status,
    visibility,
    editedByMe,
    editingNow,
    withOpenRevision,
    excludeFormId,
  });

  const rawCounts = extractCounts(formsQuery.data);
  // total real (não limitado à página carregada) — vem de
  // PaginatedResult.total, já suportado pelo backend hoje (RDN-3O).
  const total = formsQuery.data?.pages[0]?.total ?? 0;

  // A troca de filtro muda a chave da query (sem dado até carregar); as abas
  // mantêm as contagens anteriores até as novas chegarem.
  const counts = useRetainedValue(rawCounts);
  const statusCounts = useRetainedValue(formsQuery.data?.pages[0]?.meta?.statusCounts);

  return {
    forms: flattenPages(formsQuery.data),
    counts,
    statusCounts,
    total,
    fetchNextPage: formsQuery.fetchNextPage,
    hasNextPage: Boolean(formsQuery.hasNextPage),
    isFetchingNextPage: formsQuery.isFetchingNextPage,
    refetch: formsQuery.refetch,
    isLoading: formsQuery.isLoading,
    isFetching: formsQuery.isFetching,
    query: formsQuery,
  };
}

export default useMyFormsService;
