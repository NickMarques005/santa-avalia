import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

/** Item de `GET /events/me/recent` — `updatedAt` é a última interação DO USUÁRIO com o evento. */
export interface MyRecentEventItem {
  id: string;
  name: string;
  slug: string | null;
  imageUrl: string | null;
  isLive: boolean;
  updatedAt: string;
}

export const MY_RECENT_EVENTS_QUERY_KEY = ["events", "my", "recent"] as const;

export function useGetMyRecentEvents({ enabled = true }: { enabled?: boolean } = {}) {
  return useRequestQuery<Response<MyRecentEventItem[]>, MyRecentEventItem[]>(
    [...MY_RECENT_EVENTS_QUERY_KEY],
    { endpoint: EVENT_ENDPOINTS.GET_MY_RECENT_EVENTS },
    { enabled, staleTime: 60_000, select: (res) => res.data ?? [] },
  );
}
