import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicLiveEventItem } from "@/features/events/types/event.public.types";
import { publicEventKeys } from "./publicEvent.keys";

// GET public/events/live — eventos em andamento visíveis ao visitante (até 10) com prévia de projetos.
export function usePublicLiveEvents(): UseQueryResult<PublicLiveEventItem[] | undefined, Error> {
  const { viewer, ready } = usePublicQueryScope();

  return useRequestQuery<Response<PublicLiveEventItem[]>, PublicLiveEventItem[] | undefined>(
    [...publicEventKeys.live(viewer)],
    { endpoint: PUBLIC_EVENT_ENDPOINTS.LIVE },
    {
      enabled: ready,
      staleTime: 1000 * 60,
      retry: shouldRetryPublicRequest,
      select: (res) => res.data,
    },
  );
}

export default usePublicLiveEvents;
