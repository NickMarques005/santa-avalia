import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { MemberEngagementSummary } from "@/features/events/types/event.types";
import type { UseQueryResult } from "@tanstack/react-query";

interface MemberEngagementApiResponse {
  success: boolean;
  data: MemberEngagementSummary;
  message: string;
  type: string;
}

export interface UseGetEventMembersEngagementParams {
  eventId: string | null;
  enabled?: boolean;
}

// GET events/:id/members/engagement — métricas cruas de engajamento semanal
// (usadas pelo badge de resumo em CollaboratorsSection).
export function useGetEventMembersEngagement({
  eventId,
  enabled = true,
}: UseGetEventMembersEngagementParams): UseQueryResult<MemberEngagementApiResponse, Error> {
  return useRequestQuery<MemberEngagementApiResponse>(
    ["events", eventId ?? "", "members", "engagement"],
    {
      endpoint: EVENT_ENDPOINTS.MEMBERS_ENGAGEMENT(eventId ?? ""),
    },
    {
      enabled: !!eventId && enabled,
      staleTime: 1000 * 60 * 2,
      retry: 2,
    },
  );
}

export default useGetEventMembersEngagement;
