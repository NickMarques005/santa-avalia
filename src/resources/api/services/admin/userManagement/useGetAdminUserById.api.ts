import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminUser } from "@/shared/types/features/admin/adminUser.types";

export function useGetAdminUserById(id?: string, opts?: { enabled?: boolean }) {
  const enabled = opts?.enabled ?? Boolean(id);
  const key = useMemo(() => ["admin", "users", id], [id]);

  return useRequestQuery<Response<AdminUser>>(
    key,
    {
      endpoint: id ? ADMIN_ENDPOINTS.GET_USER_BY_ID(id) : "",
      method: "GET",
    },
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    }
  );
}