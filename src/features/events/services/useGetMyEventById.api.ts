import { useMemo } from "react";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { useRequestQuery } from "@/resources/api/useRequestQuery";

export function useGetEventById(
  id?: string,
  opts?: { enabled?: boolean; initialData?: AcademicEvent | null }
) {
  const enabled = opts?.enabled ?? Boolean(id);

  const key = useMemo(() => ["current-my-event", id], [id]);

  return useRequestQuery<AcademicEvent | null>(
    key,
    {
      endpoint: id ? EVENT_ENDPOINTS.GET_EVENT_BY_ID(id) : "",
      method: "GET",
    },
    {
      enabled,
      initialData: opts?.initialData ?? undefined,
      // initialData vem do cache da listagem (dados parciais), então é
      // marcado como já desatualizado (updatedAt = 0) para forçar um
      // refetch em background assim que a página monta — sem isso, o
      // staleTime abaixo faria a query aceitar o dado parcial como
      // "fresco" e nunca buscar o evento completo ao navegar via SPA.
      initialDataUpdatedAt: opts?.initialData ? 0 : undefined,
      staleTime: 1000 * 60 * 1, // 1min
      refetchOnWindowFocus: false,
      // Se a API retorna { success, message, data }, aqui a gente extrai apenas o `data`.
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: AcademicEvent | null }).data ?? null;
        }
        return (raw as AcademicEvent | null) ?? null;
      },
    }
  );
}
