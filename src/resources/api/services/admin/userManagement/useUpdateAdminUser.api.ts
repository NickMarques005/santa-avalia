import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { AdminUser, UpdateAdminUserPayload } from "@/shared/types/features/admin/adminUser.types";

export interface UpdateAdminUserVars {
  id: string;
  payload: UpdateAdminUserPayload;
}

type Data = Response<AdminUser>;

export function useUpdateAdminUser(
  options?: Omit<UseMutationOptions<Data, DefaultRequestError, UpdateAdminUserVars>, "mutationFn">
): UseMutationResult<Data, DefaultRequestError, UpdateAdminUserVars> {
  return useRequestMutation<Data, DefaultRequestError, UpdateAdminUserVars>({
    requestConfig: ({ id, payload }) => ({
      endpoint: ADMIN_ENDPOINTS.UPDATE_USER(id),
      method: "PATCH",
      data: payload,
    }),
    ...options,
  });
}