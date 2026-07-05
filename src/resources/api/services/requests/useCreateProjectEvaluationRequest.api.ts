import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { REQUEST_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { RequestData } from "@/shared/types/features/request/request.types";
import { CreateProjectEvaluationRequestPayload } from "@/shared/types/features/request/request.payload.types";

type Data = Response<RequestData>;

export function useCreateProjectEvaluationRequest(
  options?: Omit<
    UseMutationOptions<
      Data,
      DefaultRequestError,
      CreateProjectEvaluationRequestPayload
    >,
    "mutationFn"
  >,
): UseMutationResult<
  Data,
  DefaultRequestError,
  CreateProjectEvaluationRequestPayload
> {
  return useRequestMutation<
    Data,
    DefaultRequestError,
    CreateProjectEvaluationRequestPayload
  >({
    requestConfig: (data) => ({
      endpoint: REQUEST_ENDPOINTS.CREATE_PROJECT_EVALUATION,
      method: "POST",
      data,
    }),
    ...options,
  });
}
