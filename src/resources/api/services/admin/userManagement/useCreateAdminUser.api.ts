
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { AdminUser, CreateAdminUserPayload } from "@/shared/types/features/admin/adminUser.types";

type Data = Response<AdminUser>;
type Vars = CreateAdminUserPayload;

export function useCreateAdminUser(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, Vars>, "mutationFn">
): UseMutationResult<Data, DefaultRequestError, Vars> {
  return useRequestMutation<Data, DefaultRequestError, Vars>({
    requestConfig: (payload) => ({
      endpoint: ADMIN_ENDPOINTS.CREATE_USER,
      method: "POST",
      data: payload,
    }),
    ...options,
  });
}