import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";

interface DeleteManyResult {
  deletedCount: number;
  notFoundIds: string[]; // ids que não existiam
}

type Data = Response<DeleteManyResult>;
type Variables = string[];

export function useDeleteManyRequests(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, Variables>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, Variables> {
  return useRequestMutation<Data, DefaultRequestError, Variables>({
    requestConfig: (ids) => ({
      endpoint: ADMIN_ENDPOINTS.DELETE_MANY_REQUESTS,
      method: "DELETE",
      data: { ids },
    }),
    ...options,
  });
}
