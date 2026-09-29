import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  ActivityLastSeen,
  ActivityLastSeenScope,
} from "@/features/activities/types/activity-last-seen.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

interface UseGetActivityLastSeenArgs {
  scope: ActivityLastSeenScope;
  eventId?: string;
  enabled?: boolean;
}

// GET /activities/last-seen?scope=&eventId= — pode não existir ainda pro
// usuário (nunca abriu o feed nesse escopo); nesse caso o backend não tem
// nada para devolver e o fallback null é o "tudo não lido" esperado pelos
// helpers isEventActivityUnread/isMyActivityUnread.
export function useGetActivityLastSeen({
  scope,
  eventId,
  enabled = true,
}: UseGetActivityLastSeenArgs) {
  return useRequestQuery<ActivityLastSeen | null>(
    ["activities", "last-seen", scope, eventId ?? null],
    {
      endpoint: ACTIVITY_ENDPOINTS.LAST_SEEN,
      method: "GET",
      queryParams: { scope, eventId },
    },
    {
      enabled: enabled && (scope === "global" || Boolean(eventId)),
      staleTime: 1000 * 30,
      select: (raw) => unwrapEnvelope<ActivityLastSeen | null>(raw, null),
    },
  );
}

export default useGetActivityLastSeen;
