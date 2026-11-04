import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EventGeneralOverview } from "@/features/events/types/event.general.types";

export type EventGeneralResponse = Response<EventGeneralOverview>;

// Fica sob ["events", id, ...] como o resto do evento, mas com chave própria: as invalidações por socket
// (EditEventSocketProvider) a derrubam explicitamente quando membros/recursos/tarefas mudam.
export const eventGeneralKey = (eventId: string | null) => ["events", eventId ?? "", "general"];

export interface UseGetEventGeneralParams {
  id: string | null;
  // Quantas tarefas pendentes voltam em `tasks.items`
  tasksLimit?: number;
  enabled?: boolean;
}

// Contagens, distribuição de projetos e tarefas pendentes da aba Geral num fetch só (calculado na leitura).
export function useGetEventGeneral({
  id,
  tasksLimit = 4,
  enabled = true,
}: UseGetEventGeneralParams): UseQueryResult<EventGeneralResponse, Error> {
  return useRequestQuery<EventGeneralResponse>(
    // `tasksLimit` entra na chave (resultados diferentes), mas depois do prefixo usado pra invalidar
    [...eventGeneralKey(id), tasksLimit],
    { endpoint: EVENT_ENDPOINTS.GENERAL(id ?? ""), queryParams: { tasksLimit } },
    {
      enabled: !!id && enabled,
      staleTime: 1000 * 60,
      retry: 1,
    },
  );
}
