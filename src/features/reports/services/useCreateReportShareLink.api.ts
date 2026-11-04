import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportShareLink } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export interface CreateReportShareLinkDto {
  reportId: string;
  expiresInDays?: number; // default 7, máximo 30 (RDN §10)
  maxAccesses?: number;
}

// Verificado contra o backend real (reportShare.service.ts): devolve
// `{ share, shareUrl }` — não `{ shareLink, publicUrl }` como a RDN propunha — e
// `share` é um recorte do documento (sem createdBy/revokedAt).
export interface CreateReportShareLinkResponse {
  share: Pick<
    ReportShareLink,
    "id" | "reportId" | "status" | "expiresAt" | "accessCount" | "maxAccesses"
  > & { createdAt?: string };
  shareUrl: string; // {FRONTEND_BASE_URL}/relatorio/{token-em-claro} — só aparece aqui, nunca mais recuperável
}

// Só sobre relatório persistido; bloqueado se restrictedSelfService (RDN de
// backend §8). progress/RDN-reports-postevento.md §10 — POST /api/reports/:reportId/share.
export function useCreateReportShareLink(
  options?: UseMutationOptions<Response<CreateReportShareLinkResponse>, Error, CreateReportShareLinkDto>
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<CreateReportShareLinkResponse>, CreateReportShareLinkDto>({
    // `...options` antes do `onSuccess`: senão o do chamador sobrescreve a
    // invalidação de cache abaixo (que já repassa pro onSuccess do chamador).
    ...options,
    requestConfig: ({ reportId, expiresInDays, maxAccesses }) => ({
      endpoint: REPORT_ENDPOINTS.SHARE(reportId),
      method: "POST",
      data: { expiresInDays, maxAccesses },
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["reports", "status", variables.reportId] });
      queryClient.invalidateQueries({ queryKey: ["reports", "shares", variables.reportId] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
  });
}

export default useCreateReportShareLink;
