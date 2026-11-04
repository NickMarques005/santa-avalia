import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { EmptyReportsBinResult } from "@/features/admin/types/adminReport.types";

type Data = Response<EmptyReportsBinResult>;
type Variables = void;

export function useEmptyReportsBin(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Variables>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: () => ({
      endpoint: ADMIN_ENDPOINTS.EMPTY_REPORTS_BIN,
      method: "DELETE",
    }),
    ...options,
  });
}
