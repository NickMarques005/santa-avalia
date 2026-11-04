import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EventClosePreview } from "@/features/events/types/event.lifecycle.types";
import { liveEventKey } from "./useGetLiveEvent.api";

export type EventClosePreviewQueryData = Response<EventClosePreview>;

// Sob `liveEventKey` (posição 3 = "close-preview"): qualquer invalidação do live (andamento das avaliações, ciclo
// de vida) também a refaz, então o diálogo aberto não mostra contagem velha.
export const eventClosePreviewKey = (eventId: string) => [...liveEventKey(eventId), "close-preview"] as const;

export interface UseGetEventClosePreviewParams {
  eventId: string | null | undefined;
  // Só busca com o diálogo "Encerrar" aberto (o componente que usa o hook só existe nele).
  enabled?: boolean;
}

// `GET events/:id/close-preview` — pendências, projetos sem nota, formulários a arquivar e relatórios automáticos.
// Sem cache entre aberturas: o que vale é o estado de AGORA (a contagem muda a cada avaliação enviada).
export function useGetEventClosePreview({
  eventId,
  enabled = true,
}: UseGetEventClosePreviewParams): UseQueryResult<EventClosePreviewQueryData, Error> {
  return useRequestQuery<EventClosePreviewQueryData>(
    [...eventClosePreviewKey(eventId ?? "")],
    { endpoint: EVENT_ENDPOINTS.CLOSE_PREVIEW(eventId ?? "") },
    { enabled: !!eventId && enabled, staleTime: 0, gcTime: 0, retry: 1 },
  );
}

export default useGetEventClosePreview;
