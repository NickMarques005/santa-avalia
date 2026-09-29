import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";
import type { EventSettings } from "@/features/events/types/event.settings.types";

export interface UpdateEventSettingsVars {
  id: string;
  payload: Partial<EventSettings>;
}

type Data = Response<AcademicEvent>;

export default function useUpdateEventSettings(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, UpdateEventSettingsVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, UpdateEventSettingsVars> {
  return useRequestMutation<Data, DefaultRequestError, UpdateEventSettingsVars>({
    requestConfig: ({ id, payload }) => ({
      endpoint: EVENT_ENDPOINTS.UPDATE_EVENT_SETTINGS(id),
      method: "PATCH",
      data: payload,
    }),
    ...options,
  });
}
