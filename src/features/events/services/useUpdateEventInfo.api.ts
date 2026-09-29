import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";
import type { UpdateEventInfoPayload } from "@/features/events/types/event.update.types";

export interface UpdateEventInfoVars {
  id: string;
  payload: UpdateEventInfoPayload;
}

type Data = Response<AcademicEvent>;

export default function useUpdateEventInfo(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, UpdateEventInfoVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, UpdateEventInfoVars> {
  return useRequestMutation<Data, DefaultRequestError, UpdateEventInfoVars>({
    requestConfig: ({ id, payload }) => ({
      endpoint: EVENT_ENDPOINTS.UPDATE_EVENT_INFO(id),
      method: "PATCH",
      data: payload,
    }),
    ...options,
  });
}
