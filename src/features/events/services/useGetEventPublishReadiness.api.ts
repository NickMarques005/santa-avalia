import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { EventPublishReadinessData } from "@/features/events/types/event.readiness.types";

export type EventPublishReadinessResponse = Response<EventPublishReadinessData>;

export const eventPublishReadinessKey = (eventId: string | null) => [
  "events",
  eventId ?? "",
  "publish-readiness",
];

export interface UseGetEventPublishReadinessParams {
  id: string | null;
  enabled?: boolean;
}

// Prontidão de publicação calculada no backend (fonte única — o POST /publish reexecuta a mesma
// checagem). `staleTime` curto: o resultado depende de projetos/formulários/vínculos/sessões, que
// mudam em outras telas; as invalidações por socket (EditEventSocketProvider) e o refetch ao abrir o
// diálogo de publicar (EditEventPublicationProvider) cobrem o resto.
export function useGetEventPublishReadiness({
  id,
  enabled = true,
}: UseGetEventPublishReadinessParams): UseQueryResult<EventPublishReadinessResponse, Error> {
  return useRequestQuery<EventPublishReadinessResponse>(
    eventPublishReadinessKey(id),
    { endpoint: EVENT_ENDPOINTS.PUBLISH_READINESS(id ?? "") },
    {
      enabled: !!id && enabled,
      staleTime: 1000 * 20,
      retry: 1,
    },
  );
}
