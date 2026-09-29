import { useQuery, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "@/resources/api/MakeRequest";
import { TASK_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { unwrapEnvelope } from "./helpers/unwrapEnvelope.helper";
import { findTaskInQueryCache } from "./helpers/findTaskInQueryCache.helper.api";

// GET /tasks/:id — tenta hidratar do cache de listas já carregadas (mine/
// events/urgent/...) antes de bater na rede, já que abrir a sidebar de
// edição a partir de um card clicado normalmente já tem o dado em mãos.
// useQuery direto (não useRequestQuery) porque precisa de um queryFn
// customizado com o fallback de cache — o wrapper não permite sobrescrevê-lo.
export function useGetTaskById(id?: string, opts?: { enabled?: boolean }) {
  const queryClient = useQueryClient();

  return useQuery<ManualTask | null, Error>({
    queryKey: ["tasks", "detail", id ?? ""],
    queryFn: async () => {
      const cached = await findTaskInQueryCache(queryClient, id);
      if (cached) return cached;
      if (!id) return null;
      const raw = await makeRequest<unknown>({
        endpoint: TASK_ENDPOINTS.GET_BY_ID(id),
        method: "GET",
      });
      return unwrapEnvelope<ManualTask | null>(raw, null);
    },
    enabled: (opts?.enabled ?? true) && !!id,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetTaskById;
