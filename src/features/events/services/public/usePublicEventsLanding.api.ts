import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicEventsLanding } from "@/features/events/types/event.public.types";
import { publicEventKeys } from "./publicEvent.keys";

export interface UsePublicEventsLandingParams {
  enabled?: boolean;
}

// GET public/events/landing — hero (em andamento, até 10) + próximos (até 12) + recentes (até 16) numa chamada.
// Não paginado: o cache guarda o envelope e o `select` entrega só o `data`.
export function usePublicEventsLanding({
  enabled = true,
}: UsePublicEventsLandingParams = {}): UseQueryResult<PublicEventsLanding | undefined, Error> {
  const { viewer, ready } = usePublicQueryScope();

  return useRequestQuery<Response<PublicEventsLanding>, PublicEventsLanding | undefined>(
    [...publicEventKeys.landing(viewer)],
    { endpoint: PUBLIC_EVENT_ENDPOINTS.LANDING },
    {
      enabled: ready && enabled,
      staleTime: 1000 * 60 * 2,
      retry: shouldRetryPublicRequest,
      select: (res) => res.data,
    },
  );
}

export default usePublicEventsLanding;
