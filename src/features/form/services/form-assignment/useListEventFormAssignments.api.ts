import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface UseListEventFormAssignmentsParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  projectId?: string;
  unassignedOnly?: boolean;
  enabled?: boolean;
}

// GET events/:eventId/form-assignments — listagem event-wide (não por
// projeto) de FormAssignments, já denormalizada com dados de exibição do
// Form/Project e a designação de sessão atual. Endpoint novo, pedido ao
// backend em progress/RDN-3H-event-sessions.md §9 item 1 — não existe no
// servidor ainda. Alimenta a sidebar de designação de sessões, os banners
// de alerta e a checagem de conflito de drag da página de Sessões.
export function useListEventFormAssignments({
  eventId,
  page = 1,
  limit = 20,
  search,
  projectId,
  unassignedOnly,
  enabled = true,
}: UseListEventFormAssignmentsParams): UseQueryResult<
  PaginatedResult<SessionFormAssignmentItem>,
  Error
> {
  const key = [
    "events",
    eventId ?? "",
    "form-assignments",
    {
      page,
      limit,
      search: search ?? null,
      projectId: projectId ?? null,
      unassignedOnly: unassignedOnly ?? null,
    },
  ] as const;

  return useQuery<PaginatedResult<SessionFormAssignmentItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<SessionFormAssignmentItem>({
        endpoint: FORM_ASSIGNMENT_ENDPOINTS.LIST_BY_EVENT(eventId ?? ""),
        query: {
          page,
          limit,
          search: search || undefined,
          projectId: projectId || undefined,
          unassignedOnly: unassignedOnly || undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventFormAssignments;
