import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { AccessPolicy, UpdateAccessPolicyPayload } from "@/shared/types/auth/accessPolicy.types";
import { PUBLIC_ACCESS_POLICY_QUERY_KEY } from "@/resources/api/services/auth/getPublicAccessPolicy.api";
import { ACCESS_POLICY_QUERY_KEY } from "./useGetAccessPolicy.api";

export function useUpdateAccessPolicy() {
  const qc = useQueryClient();
  return useRequestMutation<Response<AccessPolicy>, DefaultRequestError, UpdateAccessPolicyPayload>({
    requestConfig: (payload) => ({ endpoint: ADMIN_ENDPOINTS.ACCESS_POLICY, method: "PATCH", data: payload }),
    onSuccess: (response) => {
      qc.setQueryData([...ACCESS_POLICY_QUERY_KEY], response);
      qc.invalidateQueries({ queryKey: [...PUBLIC_ACCESS_POLICY_QUERY_KEY] });
    },
  });
}
