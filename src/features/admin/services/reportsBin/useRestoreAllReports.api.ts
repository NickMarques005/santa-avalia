import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { RestoreAllReportsResult } from "@/features/admin/types/adminReport.types";

type Data = Response<RestoreAllReportsResult>;
type Variables = void;

export function useRestoreAllReports(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Variables>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: () => ({
      endpoint: ADMIN_ENDPOINTS.RESTORE_ALL_REPORTS,
      method: "PATCH",
    }),
    ...options,
  });
}
