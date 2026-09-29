import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminEventManagementStats } from "@/features/admin/types/adminEvent.types";

export const EVENT_MANAGEMENT_STATS_QUERY_KEY = [
  "admin",
  "events",
  "stats",
] as const;

export function useGetEventManagementStats(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<AdminEventManagementStats>>(
    [...EVENT_MANAGEMENT_STATS_QUERY_KEY],
    {
      endpoint: ADMIN_ENDPOINTS.GET_EVENT_MANAGEMENT_STATS,
      method: "GET",
    },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  );
}
