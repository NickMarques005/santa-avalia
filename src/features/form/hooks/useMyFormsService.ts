import { useRef } from "react";
import { InfiniteData } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import {
  FormOverviewItem,
  MyFormScope,
  MyFormsCounts,
  MyFormsMeta,
} from "@/features/form/types/form.item.types";
import { useGetMyForms } from "@/features/form/services/useGetMyForms.api";

interface UseMyFormsServiceOpts {
  scope?: MyFormScope;
  limit?: number;
  enabled?: boolean;
  sort?: string;
  search?: string;
  status?: string;
  visibility?: string;
  editedByMe?: boolean;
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
  });

  const rawCounts = extractCounts(formsQuery.data);
  // total real (não limitado à página carregada) — vem de
  // PaginatedResult.total, já suportado pelo backend hoje (RDN-3O).
  const total = formsQuery.data?.pages[0]?.total ?? 0;

  // Persiste os counts anteriores enquanto novos dados carregam — evita que
  // as abas fiquem sem contagem durante a transição de filtros.
  const countsRef = useRef<MyFormsCounts | undefined>(undefined);
  if (rawCounts !== undefined) {
    countsRef.current = rawCounts;
  }
  const counts = rawCounts ?? countsRef.current;

  return {
    forms: flattenPages(formsQuery.data),
    counts,
    statusCounts: formsQuery.data?.pages[0]?.meta?.statusCounts,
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
