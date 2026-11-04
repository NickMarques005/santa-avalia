import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportCounts } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import type { UseQueryResult } from "@tanstack/react-query";

// Totais por tipo/formato/origem dos relatórios persistidos do evento (GET /reports/counts?eventId=). A chave começa
// com ["reports","list"], então gerar/excluir um relatório (que invalidam esse prefixo) já atualiza a barra de números.
export function useReportCounts(eventId: string | null | undefined): UseQueryResult<Response<ReportCounts>, Error> {
  return useRequestQuery<Response<ReportCounts>>(
    ["reports", "list", "counts", eventId ?? null],
    { endpoint: REPORT_ENDPOINTS.COUNTS, method: "GET", queryParams: { eventId: eventId ?? undefined } },
    { enabled: !!eventId, staleTime: 1000 * 30 },
  );
}

export default useReportCounts;
