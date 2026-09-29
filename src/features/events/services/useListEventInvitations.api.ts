import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_INVITATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  EventInvitation,
  EventInvitationType,
} from "@/features/events/types/eventInvitation.types";

export interface UseListEventInvitationsParams {
  eventId: string | null;
  type?: EventInvitationType;
  search?: string;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

// Listagem paginada de GET events/:id/invitations — requester/target já vêm
// denormalizados na resposta (nome/avatar), sem lookup extra no client.
export function useListEventInvitations({
  eventId,
  type,
  search,
  page = 1,
  limit = 20,
  enabled = true,
}: UseListEventInvitationsParams): UseQueryResult<PaginatedResult<EventInvitation>, Error> {
  const key = [
    "events",
    eventId ?? "",
    "invitations",
    { type: type ?? null, search: search ?? null, page, limit },
  ] as const;

  return useQuery<PaginatedResult<EventInvitation>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EventInvitation>({
        endpoint: EVENT_INVITATION_ENDPOINTS.LIST(eventId ?? ""),
        query: { type, search: search || undefined, page, limit },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 30,
    retry: 2,
  });
}

export default useListEventInvitations;
