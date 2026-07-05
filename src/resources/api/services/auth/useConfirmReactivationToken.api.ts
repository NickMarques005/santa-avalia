import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { AUTH_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";

interface ConfirmReactivationTokenPayload {
  token: string;
  message?: string;
}

type Data = Response<null>;

export function useConfirmReactivationToken(
  options?: Omit<
    UseMutationOptions<
      Data,
      DefaultRequestError,
      ConfirmReactivationTokenPayload
    >,
    "mutationFn"
  >,
): UseMutationResult<
  Data,
  DefaultRequestError,
  ConfirmReactivationTokenPayload
> {
  return useRequestMutation<
    Data,
    DefaultRequestError,
    ConfirmReactivationTokenPayload
  >({
    requestConfig: (data) => ({
      endpoint: AUTH_ENDPOINTS.CONFIRM_REACTIVATION_TOKEN,
      method: "POST",
      data,
    }),
    ...options,
  });
}
