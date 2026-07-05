import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REQUEST_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { RequestData } from "@/shared/types/features/request/request.types";
import { RequestAccountValidationPayload } from "@/shared/types/features/request/request.payload.types";

type Data = Response<RequestData>;

export function useCreateAccountValidationRequest(
  options?: Omit<
    UseMutationOptions<
      Data,
      DefaultRequestError,
      RequestAccountValidationPayload
    >,
    "mutationFn"
  >,
): UseMutationResult<
  Data,
  DefaultRequestError,
  RequestAccountValidationPayload
> {
  return useRequestMutation<
    Data,
    DefaultRequestError,
    RequestAccountValidationPayload
  >({
    requestConfig: (data) => ({
      endpoint: REQUEST_ENDPOINTS.REQUEST_ACCOUNT_VALIDATION,
      method: "POST",
      data,
    }),
    ...options,
  });
}
