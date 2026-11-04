import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminReportBinStats } from "@/features/admin/types/adminReport.types";

export function useGetBinReportsStats(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<AdminReportBinStats>>(
    ["admin", "reports", "bin", "stats"],
    {
      endpoint: ADMIN_ENDPOINTS.GET_BIN_REPORTS_STATS,
      method: "GET",
    },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 30,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  );
}
