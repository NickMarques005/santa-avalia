import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EventMember } from "@/features/events/types/event.types";
import type { EventRole } from "@/features/events/types/event.structure.types";

// Categorias filtráveis: "organizador" é flag (organizerIds), não role de
// usuário — no backend as categorias são exclusivas (organizador só casa
// com "organizador").
export type EventMemberFilterRole = EventRole;

export type EventMemberCounts = Partial<Record<EventMemberFilterRole, number>>;

export interface EventMembersListMeta {
  // Membros por categoria, independente dos `roles` selecionados (só a
  // busca influencia) — dá pra desenhar os chips sem buscar todos os membros.
  counts: EventMemberCounts;
}

export interface UseGetEventMembersListParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  // Roles empilhados (OR). Vazio = sem filtro.
  roles?: EventMemberFilterRole[];
  enabled?: boolean;
}

export const EVENT_MEMBERS_LIST_PAGE_SIZE = 15;

// Listagem da seção "Membros do Evento" (view): paginação, busca e filtro
// por roles empilhados resolvidos no backend (GET events/:id/members). Separado
// de useGetEventMembers, que atende consumidores com filtro de role único.
export function useGetEventMembersList({
  eventId,
  page = 1,
  limit = EVENT_MEMBERS_LIST_PAGE_SIZE,
  search,
  roles = [],
  enabled = true,
}: UseGetEventMembersListParams): UseQueryResult<
  PaginatedResult<EventMember, EventMembersListMeta>,
  Error
> {
  // ordenado: a mesma seleção em ordens diferentes reaproveita o cache
  const sortedRoles = [...roles].sort();

  const key = [
    "events",
    eventId ?? "",
    "members",
    "list",
    { page, limit, search: search ?? null, roles: sortedRoles },
  ] as const;

  return useQuery<PaginatedResult<EventMember, EventMembersListMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EventMember, EventMembersListMeta>({
        endpoint: EVENT_ENDPOINTS.MEMBERS(eventId ?? ""),
        query: {
          page,
          limit,
          search: search || undefined,
          roles: sortedRoles.length ? sortedRoles : undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetEventMembersList;
