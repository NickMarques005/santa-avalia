import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { AUTH_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicAccessPolicy } from "@/shared/types/auth/accessPolicy.types";

export const PUBLIC_ACCESS_POLICY_QUERY_KEY = ["auth", "access-policy"] as const;

export function useGetPublicAccessPolicy(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<PublicAccessPolicy>>(
    [...PUBLIC_ACCESS_POLICY_QUERY_KEY],
    { endpoint: AUTH_ENDPOINTS.ACCESS_POLICY, method: "GET" },
    { enabled: opts?.enabled ?? true, staleTime: 1000 * 60 * 5, refetchOnWindowFocus: false },
  );
}
