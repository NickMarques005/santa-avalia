import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { AdminRequest } from "@/shared/types/features/admin/adminRequest.types";

type Data = Response<AdminRequest>;

export function useApproveRequest(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, string>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, string> {
  return useRequestMutation<Data, DefaultRequestError, string>({
    requestConfig: (id) => ({
      endpoint: ADMIN_ENDPOINTS.APPROVE_REQUEST(id),
      method: "PATCH",
    }),
    ...options,
  });
}
