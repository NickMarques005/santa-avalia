import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportShareLink } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";

// Links do relatório (mais novo primeiro), sem o token — ele só existe na resposta da criação. `active` vencido já vem `expired`.
export type ReportShareItem = Omit<ReportShareLink, "createdBy" | "revokedById">;

export const reportSharesQueryKey = (reportId: string | null | undefined) => ["reports", "shares", reportId] as const;

export function useListReportShares(reportId: string | null | undefined, enabled = true) {
  return useRequestQuery<Response<ReportShareItem[]>>(
    [...reportSharesQueryKey(reportId)],
    { endpoint: REPORT_ENDPOINTS.SHARE(reportId ?? ""), method: "GET" },
    { enabled: !!reportId && enabled },
  );
}

export default useListReportShares;
