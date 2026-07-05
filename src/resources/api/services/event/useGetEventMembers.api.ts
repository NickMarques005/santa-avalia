import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { UseQueryResult } from "@tanstack/react-query";
import type { EventMember } from "@/shared/types/features/event/event.types";

interface EventMembersApiResponse {
  success: boolean;
  data: EventMember[];
  message: string;
  type: string;
}

export interface UseGetEventMembersParams {
  eventId: string | null;
  enabled?: boolean;
}

export function useGetEventMembers({
  eventId,
  enabled = true,
}: UseGetEventMembersParams): UseQueryResult<EventMembersApiResponse, Error> {
  return useRequestQuery<EventMembersApiResponse>(
    ["events", eventId ?? "", "members"],
    {
      endpoint: EVENT_ENDPOINTS.MEMBERS(eventId ?? ""),
    },
    {
      enabled: !!eventId && enabled,
      staleTime: 1000 * 60 * 2,
      retry: 2,
    },
  );
}