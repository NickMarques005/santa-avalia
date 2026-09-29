import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface UnarchiveEventVars {
  id: string;
}

type Data = Response<AcademicEvent>;

export default function useUnarchiveEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, UnarchiveEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, UnarchiveEventVars> {
  return useRequestMutation<Data, DefaultRequestError, UnarchiveEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.UNARCHIVE_EVENT(id),
      method: "PATCH",
    }),
    ...options,
  });
}
