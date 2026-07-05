import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";

interface ApproveManyResult {
  approvedCount: number;
  skippedIds: string[]; // ids ignorados (já aprovados, expirados, etc.)
}

type Data = Response<ApproveManyResult>;
type Variables = string[];

export function useApproveManyRequests(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Variables>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: (ids) => ({
      endpoint: ADMIN_ENDPOINTS.APPROVE_MANY_REQUESTS,
      method: "POST",
      data: { ids },
    }),
    ...options,
  });
}
