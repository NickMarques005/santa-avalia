import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  ReportGenerateRequest,
  ReportGenerateResponse,
} from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

// Backend responde envelopado (`{ data, message, type }`) — nunca tipar o
// retorno como `ReportGenerateResponse` puro (ver useCreateFormTemplate.api.ts).
// Dispara requested -> generating -> ready/persisted/failed via socket
// (progress/RDN-reports-postevento.md §8; report:update — ver
// SocketContext/types.ts).
export function useGenerateReport(
  options?: UseMutationOptions<Response<ReportGenerateResponse>, Error, ReportGenerateRequest>
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<ReportGenerateResponse>, ReportGenerateRequest>({
    // `...options` antes do `onSuccess`: senão o do chamador sobrescreve a
    // invalidação de cache abaixo (que já repassa pro onSuccess do chamador).
    ...options,
    requestConfig: (body) => ({
      endpoint: REPORT_ENDPOINTS.GENERATE,
      method: "POST",
      data: body,
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["reports", "list"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
  });
}

export default useGenerateReport;
