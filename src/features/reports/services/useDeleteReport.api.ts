import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

// Dono do relatório ou admin (progress/RDN-reports-postevento.md §12 —
// DELETE /api/reports/:reportId).
export function useDeleteReport(options?: UseMutationOptions<Response<null>, Error, string>) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<null>, string>({
    // `...options` antes do `onSuccess`: senão o do chamador sobrescreve a
    // invalidação de cache abaixo (que já repassa pro onSuccess do chamador).
    ...options,
    requestConfig: (reportId) => ({
      endpoint: REPORT_ENDPOINTS.DELETE(reportId),
      method: "DELETE",
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["reports", "list"] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
  });
}

export default useDeleteReport;
