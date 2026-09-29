import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import type { EventFormSortValue, EventFormStatusFilterValue } from "@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage/types.ts/event-form.types";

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
  enabled = true,
}: UseListEventFormsParams): UseQueryResult<PaginatedResult<EditFormItem>, Error> {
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
    },
  ] as const;

  return useQuery<PaginatedResult<EditFormItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EditFormItem>({
        endpoint: FORM_ENDPOINTS.LIST(eventId ?? ""),
        query: {
          page,
          limit,
          search: search || undefined,
          status: status && status !== "all" ? status : undefined,
          sort,
          ids: idsKey || undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventForms;
