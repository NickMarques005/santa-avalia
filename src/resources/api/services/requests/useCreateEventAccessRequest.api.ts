import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REQUEST_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { RequestData } from "@/shared/types/features/request/request.types";
import { CreateEventAccessRequestPayload } from "@/shared/types/features/request/request.payload.types";

type Data = Response<RequestData>;

export function useCreateEventAccessRequest(
  options?: Omit<
    UseMutationOptions<
      Data,
      DefaultRequestError,
      CreateEventAccessRequestPayload
    >,
    "mutationFn"
  >,
): UseMutationResult<
  Data,
  DefaultRequestError,
  CreateEventAccessRequestPayload
> {
  return useRequestMutation<
    Data,
    DefaultRequestError,
    CreateEventAccessRequestPayload
  >({
    requestConfig: (data) => ({
      endpoint: REQUEST_ENDPOINTS.CREATE_EVENT_ACCESS,
      method: "POST",
      data,
    }),
    ...options,
  });
}
