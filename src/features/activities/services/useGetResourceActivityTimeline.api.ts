import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ResourceActivityEvent } from "@/features/events/subfeatures/edit/types/resource/resource-activity.types";
import type { GetResourceActivityTimelineArgs } from "./activity.dto.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

interface ResourceActivityTimelineResponse {
  period: string;
  records: ResourceActivityEvent[];
}

const FALLBACK: ResourceActivityTimelineResponse = { period: "", records: [] };

// GET /events/:id/resource-activity?period=... — lista plana, sem
// bucketing (o agrupamento continua client-side, ver
// groupResourceActivityByPeriod).
export function useGetResourceActivityTimeline(
  { eventId, period }: GetResourceActivityTimelineArgs,
  opts?: { enabled?: boolean },
) {
  return useRequestQuery<ResourceActivityTimelineResponse>(
    ["activities", "resource-timeline", eventId, period],
    {
      endpoint: ACTIVITY_ENDPOINTS.RESOURCE_TIMELINE(eventId),
      method: "GET",
      queryParams: { period },
    },
    {
      enabled: (opts?.enabled ?? true) && Boolean(eventId),
      staleTime: 1000 * 60 * 2,
      select: (raw) =>
        unwrapEnvelope<ResourceActivityTimelineResponse>(raw, FALLBACK),
    },
  );
}

export default useGetResourceActivityTimeline;
