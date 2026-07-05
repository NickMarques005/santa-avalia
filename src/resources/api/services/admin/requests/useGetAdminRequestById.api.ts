import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminRequest } from "@/shared/types/features/admin/adminRequest.types";

export function useGetAdminRequestById(
  id?: string,
  opts?: { enabled?: boolean },
) {
  const enabled = opts?.enabled ?? Boolean(id);
  const key = useMemo(() => ["admin", "requests", id], [id]);

  return useRequestQuery<Response<AdminRequest>>(
    key,
    {
      endpoint: id ? ADMIN_ENDPOINTS.GET_REQUEST_BY_ID(id) : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  );
}
