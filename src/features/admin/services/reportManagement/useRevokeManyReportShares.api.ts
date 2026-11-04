import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { BulkRevokeReportSharesResult } from "@/features/admin/types/adminReport.types";

type Data = Response<BulkRevokeReportSharesResult>;
type Variables = string[];

export function useRevokeManyReportShares(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Variables>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: (ids) => ({
      endpoint: ADMIN_ENDPOINTS.REVOKE_MANY_REPORT_SHARES,
      method: "POST",
      data: { ids },
    }),
    ...options,
  });
}
