import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export interface UserManagementStats {
  totalUsers: number;
  activeUsers: number;
  pendingUsers: number;
}

export const USER_MANAGEMENT_STATS_QUERY_KEY = [
  "admin",
  "users",
  "stats",
] as const;

export function useGetUserManagementStats(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<UserManagementStats>>(
    [...USER_MANAGEMENT_STATS_QUERY_KEY],
    {
      endpoint: ADMIN_ENDPOINTS.GET_USER_STATS,
      method: "GET",
    },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  );
}
