import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportItem } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseQueryOptions, UseQueryResult } from "@tanstack/react-query";

// Verificado contra o backend real (progress/PROGRESS.md §25): GET
// /reports/:id/status devolve o `ReportItem` COMPLETO formatado (`fmt()`,
// id-keyed), não uma forma reduzida — corrigido aqui depois de a RDN
// original ter proposto uma forma mais enxuta que o backend não implementou.
// Só o evento de socket `report:update` é reduzido de verdade (ver
// `ReportSocketUpdatePayload` em SocketContext/types.ts — sem downloadUrl,
// nunca é enviado; buscar via useDownloadReport depois de ver status
// "ready"/"persisted").
export type ReportStatusResponse = ReportItem;

// Alternativa de polling ao socket (progress/RDN-reports-postevento.md §12 —
// GET /api/reports/:reportId/status). Preferir o socket quando disponível;
// isso existe pro fallback e pra tela de status sem depender de conexão viva.
export function useGetReportStatus(
  reportId: string | null | undefined,
  options?: Omit<
    UseQueryOptions<Response<ReportStatusResponse>, Error, Response<ReportStatusResponse>>,
    "queryKey" | "queryFn"
  >
): UseQueryResult<Response<ReportStatusResponse>, Error> {
  return useRequestQuery<Response<ReportStatusResponse>>(
    ["reports", "status", reportId],
    { endpoint: REPORT_ENDPOINTS.STATUS(reportId ?? ""), method: "GET" },
    { enabled: !!reportId, ...options }
  );
}

export default useGetReportStatus;
