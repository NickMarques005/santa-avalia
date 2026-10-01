import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EventLiveData } from "@/features/events/types/event.live.types";

// Prefixo de TODAS as queries do modo live de um evento — invalidar `liveEventKey(id)` refaz a casca e as
// listagens (grupos de avaliação, sessões do projeto, em andamento, alertas) de uma vez.
export const liveEventKey = (eventId: string) => ["events", "live", eventId] as const;

// O cache guarda o envelope da API (mesmo padrão de `current-my-event`); quem lê usa `select: res.data`.
export type LiveEventQueryData = Response<EventLiveData>;

export interface UseGetLiveEventParams {
  eventId: string | null | undefined;
  enabled?: boolean;
}

// Casca do evento em andamento num fetch só (`GET events/:id/live`): evento, permissões do usuário, painel,
// presença, sessões e — para quem gerencia — o estado do ciclo de vida. O socket mantém o cache em dia.
export function useGetLiveEvent({
  eventId,
  enabled = true,
}: UseGetLiveEventParams): UseQueryResult<LiveEventQueryData, Error> {
  return useRequestQuery<LiveEventQueryData>(
    [...liveEventKey(eventId ?? "")],
    { endpoint: EVENT_ENDPOINTS.LIVE(eventId ?? "") },
    { enabled: !!eventId && enabled },
  );
}

export default useGetLiveEvent;
