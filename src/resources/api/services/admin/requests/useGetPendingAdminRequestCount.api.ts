import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

interface PendingAdminRequestCountData {
  pending: number;
}

export const PENDING_ADMIN_REQUEST_COUNT_QUERY_KEY = [
  "admin",
  "requests",
  "pending-count",
] as const;

export function useGetPendingAdminRequestCount(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<PendingAdminRequestCountData>>(
    [...PENDING_ADMIN_REQUEST_COUNT_QUERY_KEY],
    {
      endpoint: ADMIN_ENDPOINTS.GET_PENDING_REQUEST_COUNT,
      method: "GET",
    },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60 * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  );
}
