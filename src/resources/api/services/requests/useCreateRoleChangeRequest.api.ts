// useCreateRoleChangeRequest.api.ts
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REQUEST_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { RequestData } from "@/shared/types/features/request/request.types";
import { CreateRoleChangeRequestPayload } from "@/shared/types/features/request/request.payload.types";

type Data = Response<RequestData>;

export function useCreateRoleChangeRequest(
  options?: Omit<
    UseMutationOptions<
      Data,
      DefaultRequestError,
      CreateRoleChangeRequestPayload
    >,
    "mutationFn"
  >,
): UseMutationResult<
  Data,
  DefaultRequestError,
  CreateRoleChangeRequestPayload
> {
  return useRequestMutation<
    Data,
    DefaultRequestError,
    CreateRoleChangeRequestPayload
  >({
    requestConfig: (data) => ({
      endpoint: REQUEST_ENDPOINTS.CREATE_ROLE_CHANGE,
      method: "POST",
      data,
    }),
    ...options,
  });
}
