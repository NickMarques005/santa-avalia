import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { BulkUnarchiveEventsResult } from "@/features/admin/types/adminEvent.types";

type Data = Response<BulkUnarchiveEventsResult>;
type Variables = string[];

export function useUnarchiveManyAdminEvents(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Variables>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: (ids) => ({
      endpoint: ADMIN_ENDPOINTS.UNARCHIVE_MANY_EVENTS,
      method: "PATCH",
      data: { ids },
    }),
    ...options,
  });
}
