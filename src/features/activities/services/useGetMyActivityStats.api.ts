import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ACTIVITY_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { MyActivityStats } from "./activity.dto.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";

const FALLBACK: MyActivityStats = {
  total: 0,
  unread: 0,
  todayCount: 0,
  lastActivityAt: null,
  byEntityType: {},
};

// GET /activities/mine/stats — soma as 3 fontes (event+app via watermark,
// user via isRead). todayCount conta só EventActivity por ora (RDN §5).
export function useGetMyActivityStats(opts?: { enabled?: boolean }) {
  return useRequestQuery<MyActivityStats>(
    ["activities", "mine", "stats"],
    { endpoint: ACTIVITY_ENDPOINTS.MINE_STATS, method: "GET" },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      select: (raw) => unwrapEnvelope<MyActivityStats>(raw, FALLBACK),
    },
  );
}

export default useGetMyActivityStats;
