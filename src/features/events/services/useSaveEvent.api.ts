import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";

export interface SaveEventVars {
  id: string;
}

type Data = Response<null>;

export default function useSaveEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, SaveEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, SaveEventVars> {
  return useRequestMutation<Data, DefaultRequestError, SaveEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.SAVE_EVENT(id),
      method: "POST",
    }),
    ...options,
  });
}
