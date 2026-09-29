import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportDownloadResponse } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions } from "@tanstack/react-query";

// Gera signed URL nova a cada chamada (TTL 15min, progress/RDN-reports-
// postevento.md §11) — nunca cacheia a URL além disso, por isso é uma
// mutation (disparada pelo clique de "baixar"), não uma query em cache.
export function useDownloadReport(
  options?: UseMutationOptions<Response<ReportDownloadResponse>, Error, string>
) {
  return useRequestMutation<Response<ReportDownloadResponse>, string>({
    requestConfig: (reportId) => ({
      endpoint: REPORT_ENDPOINTS.DOWNLOAD(reportId),
      method: "GET",
    }),
    ...options,
  });
}

export default useDownloadReport;
