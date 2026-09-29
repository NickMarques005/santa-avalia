import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export interface ArchiveEventVars {
  id: string;
}

type Data = Response<AcademicEvent>;

export default function useArchiveEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, ArchiveEventVars>, "mutationFn">,
): UseMutationResult<Data, DefaultRequestError, ArchiveEventVars> {
  return useRequestMutation<Data, DefaultRequestError, ArchiveEventVars>({
    requestConfig: ({ id }) => ({
      endpoint: EVENT_ENDPOINTS.ARCHIVE_EVENT(id),
      method: "PATCH",
    }),
    ...options,
  });
}
