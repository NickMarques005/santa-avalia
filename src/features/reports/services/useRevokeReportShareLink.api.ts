import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export interface RevokeReportShareLinkDto {
  reportId: string;
  shareId: string;
}

// progress/RDN-reports-postevento.md §10 — DELETE /api/reports/:reportId/share/:shareId.
export function useRevokeReportShareLink(
  options?: UseMutationOptions<Response<null>, Error, RevokeReportShareLinkDto>
) {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<null>, RevokeReportShareLinkDto>({
    requestConfig: ({ reportId, shareId }) => ({
      endpoint: REPORT_ENDPOINTS.REVOKE_SHARE(reportId, shareId),
      method: "DELETE",
    }),
    ...options,
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["reports", "shares", variables.reportId] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
  });
}

export default useRevokeReportShareLink;
