import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";

export interface UnsaveEventVars {
  id: string;
}

type Data = Response<null>;

export default function useUnsaveEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, UnsaveEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, UnsaveEventVars> {
  return useRequestMutation<Data, DefaultRequestError, UnsaveEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.SAVE_EVENT(id),
      method: "DELETE",
    }),
    ...options,
  });
}
