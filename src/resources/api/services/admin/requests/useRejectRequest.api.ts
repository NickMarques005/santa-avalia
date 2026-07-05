import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type {
  AdminRequest,
  RejectAdminRequestPayload,
} from "@/shared/types/features/admin/adminRequest.types";

type Data = Response<AdminRequest>;

export function useRejectRequest(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, RejectAdminRequestPayload>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, RejectAdminRequestPayload> {
  return useRequestMutation<
    Data,
    DefaultRequestError,
    RejectAdminRequestPayload
  >({
    requestConfig: ({ id, rejectionReason }) => ({
      endpoint: ADMIN_ENDPOINTS.REJECT_REQUEST(id),
      method: "PATCH",
      data: { rejectionReason },
    }),
    ...options,
  });
}
