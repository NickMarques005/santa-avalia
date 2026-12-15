import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AccessPolicy } from "@/shared/types/auth/accessPolicy.types";

export const ACCESS_POLICY_QUERY_KEY = ["admin", "access-policy"] as const;

export function useGetAccessPolicy(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<AccessPolicy>>(
    [...ACCESS_POLICY_QUERY_KEY],
    { endpoint: ADMIN_ENDPOINTS.ACCESS_POLICY, method: "GET" },
    { enabled: opts?.enabled ?? true, staleTime: 1000 * 60 * 5, refetchOnWindowFocus: false },
  );
}
