import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { EmptyBinResult } from "@/shared/types/features/admin/adminUser.types";

type Data = Response<EmptyBinResult>;

export function useEmptyBin(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, void>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, void> {
  return useRequestMutation<Data, DefaultRequestError, void>({
    requestConfig: () => ({
      endpoint: ADMIN_ENDPOINTS.EMPTY_BIN,
      method: "DELETE",
    }),
    ...options,
  });
}
