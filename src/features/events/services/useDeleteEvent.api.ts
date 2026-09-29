import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";

export interface DeleteEventVars {
  id: string;
}

// data é sempre null — soft delete, sem documento pra devolver.
type Data = Response<null>;

export default function useDeleteEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, DeleteEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, DeleteEventVars> {
  return useRequestMutation<Data, DefaultRequestError, DeleteEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.DELETE_EVENT(id),
      method: "DELETE",
    }),
    ...options,
  });
}
