import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicEventDetails } from "@/features/events/types/event.public.types";
import { publicEventKeys } from "./publicEvent.keys";

export interface UseGetPublicEventParams {
  slug: string | null | undefined;
  enabled?: boolean;
}

// GET public/events/:slug — detalhe + `canonicalSlug` (≠ slug da URL ⇒ o provider faz `navigate(replace)`) +
// `display` (abas escondidas). 404 é genérico (inexistente/rascunho/privado/escondido): o erro carrega
// `status` — use `getPublicErrorKind`. O cache guarda o envelope e o `select` entrega só o `data`.
export function useGetPublicEvent({
  slug,
  enabled = true,
}: UseGetPublicEventParams): UseQueryResult<PublicEventDetails | undefined, Error> {
  const { viewer, ready } = usePublicQueryScope();

  return useRequestQuery<Response<PublicEventDetails>, PublicEventDetails | undefined>(
    [...publicEventKeys.detail(slug ?? "", viewer)],
    { endpoint: slug ? PUBLIC_EVENT_ENDPOINTS.GET_BY_SLUG(slug) : "" },
    {
      enabled: ready && !!slug && enabled,
      staleTime: 1000 * 60 * 5,
      retry: shouldRetryPublicRequest,
      // A API já cacheia 60 s e limita 120/min por IP — não refaz a chamada só por voltar à aba.
      refetchOnWindowFocus: false,
      select: (res) => res.data,
    },
  );
}

export default useGetPublicEvent;
