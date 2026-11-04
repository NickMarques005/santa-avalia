import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { SystemHealth } from "@/features/admin/types/adminOperations.types";

export const SYSTEM_HEALTH_QUERY_KEY = ["admin", "system", "health"] as const;

// A leitura é feita na hora (pinga banco, Redis e R2): atualiza sozinha enquanto a tela está aberta.
export function useGetSystemHealth(opts?: { enabled?: boolean; refetchInterval?: number | false }) {
  return useRequestQuery<Response<SystemHealth>>(
    [...SYSTEM_HEALTH_QUERY_KEY],
    { endpoint: ADMIN_ENDPOINTS.GET_SYSTEM_HEALTH, method: "GET" },
    {
      enabled: opts?.enabled ?? true,
      refetchInterval: opts?.refetchInterval ?? 30_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  );
}
