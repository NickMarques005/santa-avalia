import { useCallback } from "react";
import { useGetEventViewById } from "@/features/events/services/useGetEventViewById.api";

export interface UseEventViewServiceParams {
  id: string | null;
  enabled?: boolean;
}

// Membros não são carregados aqui: a seção "Membros do Evento" busca a própria
// página/filtro no servidor (useGetEventMembersList).
export function useEventViewService({
  id,
  enabled = true,
}: UseEventViewServiceParams) {
  const query = useGetEventViewById({ id, enabled });

  const eventView = query.data?.data ?? null;

  const refetch = useCallback(async () => {
    await query.refetch();
  }, [query.refetch]);

  return {
    eventView,
    isLoading: query.isLoading,
    error: query.error,
    refetch,
    query,
  };
}
