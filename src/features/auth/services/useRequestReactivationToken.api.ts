import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { AUTH_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";

interface RequestReactivationTokenPayload {
  identifier: string;
}

type Data = Response<null>;

export function useRequestReactivationToken(
  options?: Omit<
    UseMutationOptions<
      Data,
      DefaultRequestError,
      RequestReactivationTokenPayload
    >,
    "mutationFn"
  >,
): UseMutationResult<
  Data,
  DefaultRequestError,
  RequestReactivationTokenPayload
> {
  return useRequestMutation<
    Data,
    DefaultRequestError,
    RequestReactivationTokenPayload
  >({
    requestConfig: (data) => ({
      endpoint: AUTH_ENDPOINTS.REQUEST_REACTIVATION_TOKEN,
      method: "POST",
      data,
    }),
    ...options,
  });
}
