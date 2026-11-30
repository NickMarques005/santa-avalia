import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { LiveAlertsResponse } from "@/features/events/types/event.live.alerts.types";
import { liveEventKey } from "./useGetLiveEvent.api";

export type LiveAlertsQueryData = Response<LiveAlertsResponse>;

// Sob `liveEventKey` (posição 3 = "alerts"): as recargas de lista do socket e a invalidação de ciclo de vida
// também a refazem.
export const liveAlertsKey = (eventId: string) => [...liveEventKey(eventId), "alerts"] as const;

// Os alertas dependem do relógio (sessão começa, avaliação atrasa) e da presença (quem saiu), que o socket
// não anuncia — por isso, além dos eventos, há uma releitura periódica.
export const LIVE_ALERTS_POLL_MS = 60_000;

export interface UseGetLiveAlertsParams {
  eventId: string | null | undefined;
  // `permissions.canViewAlerts` — sem isso o backend responde 403, então nem se pergunta.
  enabled?: boolean;
}

// `GET events/:id/live/alerts` — só para quem vê o andamento de todos os avaliadores.
export function useGetLiveAlerts({
  eventId,
  enabled = true,
}: UseGetLiveAlertsParams): UseQueryResult<LiveAlertsQueryData, Error> {
  return useRequestQuery<LiveAlertsQueryData>(
    [...liveAlertsKey(eventId ?? "")],
    { endpoint: EVENT_ENDPOINTS.LIVE_ALERTS(eventId ?? "") },
    {
      enabled: !!eventId && enabled,
      refetchInterval: LIVE_ALERTS_POLL_MS,
      // aba em segundo plano não precisa gastar leitura de grupos + presença a cada minuto
      refetchIntervalInBackground: false,
      retry: (failureCount, error) =>
        !(error instanceof DefaultRequestError && error.status === 403) && failureCount < 2,
    },
  );
}

export default useGetLiveAlerts;
