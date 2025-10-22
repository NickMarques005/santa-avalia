
import type { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import { useRequestMutation } from "../../useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/default-error";
import { Response } from "@/shared/types/api/response.types";

type Vars = CreateEventFormValues;
type Data = Response<AcademicEvent>;

export default function useCreateNewEvent(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, Vars>, "mutationFn">
): UseMutationResult<Data, DefaultRequestError, Vars> {
  return useRequestMutation<Data, DefaultRequestError, Vars>({
    requestConfig: (payload: Vars) => ({
      endpoint: EVENT_ENDPOINTS.CREATE_EVENT,
      method: "POST",
      data: payload,
    }),
    ...options,
  });
}