import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";

type Data = Response<null>;

export function useCompleteWelcomePopup(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, void>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, void> {
  return useRequestMutation<Data, DefaultRequestError, void>({
    requestConfig: () => ({
      endpoint: USER_ENDPOINTS.COMPLETE_WELCOME_POPUP,
      method: "PATCH",
    }),
    ...options,
  });
}
