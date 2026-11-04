import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminReportStats } from "@/features/admin/types/adminReport.types";

export const REPORT_MANAGEMENT_STATS_QUERY_KEY = [
  "admin",
  "reports",
  "stats",
] as const;

export function useGetReportManagementStats(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<AdminReportStats>>(
    [...REPORT_MANAGEMENT_STATS_QUERY_KEY],
    {
      endpoint: ADMIN_ENDPOINTS.GET_REPORT_MANAGEMENT_STATS,
      method: "GET",
    },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  );
}
