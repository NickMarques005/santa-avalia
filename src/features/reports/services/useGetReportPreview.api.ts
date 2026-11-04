import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportContent } from "@/features/reports/types/reportContent.types";
import type { Response } from "@/shared/types/api/response.types";

// `content: null` = relatório gerado antes da prévia existir (ou sem arquivo ainda) — a tela cai no "baixe o arquivo".
export interface ReportPreviewResponse {
  content: ReportContent | null;
}

// O conteúdo é imutável depois da geração (o backend o guarda ao lado do arquivo), então não precisa refazer a busca.
export function useGetReportPreview(reportId: string | null | undefined, enabled = true) {
  return useRequestQuery<Response<ReportPreviewResponse>>(
    ["reports", "preview", reportId],
    { endpoint: REPORT_ENDPOINTS.PREVIEW(reportId ?? ""), method: "GET" },
    { enabled: !!reportId && enabled, staleTime: Infinity },
  );
}

export default useGetReportPreview;
