import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { BulkPermanentDeleteEventsResult } from "@/features/admin/types/adminEvent.types";

type Data = Response<BulkPermanentDeleteEventsResult>;
type Variables = string[];

export function usePermanentDeleteManyEvents(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Variables>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: (ids) => ({
      endpoint: ADMIN_ENDPOINTS.PERMANENT_DELETE_MANY_BIN_EVENTS,
      method: "DELETE",
      data: { ids },
    }),
    ...options,
  });
}
