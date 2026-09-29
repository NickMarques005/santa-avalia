import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EventActivityStats } from "./activity.dto.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

const FALLBACK: EventActivityStats = { total: 0, unread: 0, byScope: {} };

// GET /events/:eventId/activities/stats — unread sempre via ActivityLastSeen
// do usuário no escopo, nunca de um campo isRead (EventActivity não tem).
export function useGetEventActivityStats(eventId: string, opts?: { enabled?: boolean }) {
  return useRequestQuery<EventActivityStats>(
    ["activities", "event", eventId, "stats"],
    { endpoint: ACTIVITY_ENDPOINTS.EVENT_STATS(eventId), method: "GET" },
    {
      enabled: (opts?.enabled ?? true) && Boolean(eventId),
      staleTime: 1000 * 60 * 2,
      select: (raw) => unwrapEnvelope<EventActivityStats>(raw, FALLBACK),
    },
  );
}

export default useGetEventActivityStats;
