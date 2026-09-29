import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EventMember } from "@/features/events/types/event.types";
import type { UserRole } from "@/shared/types/auth/userRole.types";

export interface UseGetEventMembersParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  search?: string;
  role?: UserRole;
  enabled?: boolean;
}

// Listagem paginada de GET events/:id/members (busca por nome/email/username
// e filtro por role resolvidos no backend).
export function useGetEventMembers({
  eventId,
  page = 1,
  limit = 20,
  search,
  role,
  enabled = true,
}: UseGetEventMembersParams): UseQueryResult<PaginatedResult<EventMember>, Error> {
  const key = [
    "events",
    eventId ?? "",
    "members",
    { page, limit, search: search ?? null, role: role ?? null },
  ] as const;

  return useQuery<PaginatedResult<EventMember>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EventMember>({
        endpoint: EVENT_ENDPOINTS.MEMBERS(eventId ?? ""),
        query: { page, limit, search: search || undefined, role: role || undefined },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetEventMembers;
