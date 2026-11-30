import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { EventFormSortValue, EventFormStatusFilterValue } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditFormResourcePage/types.ts/event-form.types";

// Total de forms em atenção do evento (independe dos filtros)
export interface EventFormsMeta {
  counts?: { attention: number };
}

export interface UseListEventFormsParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  status?: EventFormStatusFilterValue;
  sort?: EventFormSortValue;
  // Busca compacta por ids específicos (ex: formulários vinculados a um
  // projeto via FormAssignment) — backend ignora paginação normal quando
  // presente, ver progress/RDN-3D-linked-resources-compact-endpoints.md §2.
  ids?: string[];
  // "Em atenção" — filtro real do backend (publicado sem seção, rascunho sem projeto)
  needsAttention?: boolean;
  enabled?: boolean;
}

// Listagem paginada de GET events/:id/forms — busca/filtro/ordenação de
// verdade feitos pelo backend (diferente de Disciplinas na Fase A, aqui a
// listagem é server-side desde o início, ver RDN Tarefa 3 Fase B seção 3).
export function useListEventForms({
  eventId,
  page = 1,
  limit = 20,
  search,
  status,
  sort,
  ids,
  needsAttention,
  enabled = true,
}: UseListEventFormsParams): UseQueryResult<PaginatedResult<EditFormItem, EventFormsMeta>, Error> {
  const idsKey = ids && ids.length > 0 ? [...ids].sort().join(",") : null;

  const key = [
    "events",
    eventId ?? "",
    "forms",
    {
      page,
      limit,
      search: search ?? null,
      status: status ?? null,
      sort: sort ?? null,
      ids: idsKey,
      needsAttention: needsAttention ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<EditFormItem, EventFormsMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EditFormItem, EventFormsMeta>({
        endpoint: FORM_ENDPOINTS.LIST(eventId ?? ""),
        query: {
          page,
          limit,
          search: search || undefined,
          status: status && status !== "all" ? status : undefined,
          sort,
          ids: idsKey || undefined,
          needsAttention: needsAttention || undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventForms;
