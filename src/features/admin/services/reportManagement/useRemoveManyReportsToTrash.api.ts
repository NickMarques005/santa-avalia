import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { BulkTrashReportsResult } from "@/features/admin/types/adminReport.types";

type Data = Response<BulkTrashReportsResult>;
type Variables = string[];

export function useRemoveManyReportsToTrash(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Variables>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: (ids) => ({
      endpoint: ADMIN_ENDPOINTS.REMOVE_MANY_REPORTS_TO_TRASH,
      method: "DELETE",
      data: { ids },
    }),
    ...options,
  });
}
