import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_EVENT_ENDPOINTS, PUBLIC_PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicAward, PublicEventAwards } from "@/features/projects/types/project.public.types";
import { publicProjectKeys } from "./publicProject.keys";

// GET public/projects/awards — premiados por evento com resultados publicados nos últimos 3 meses (até 10 eventos,
// do publicado mais recente ao mais antigo). Vem `[]` quando não há nenhum: a tela esconde a seção.
export function usePublicProjectAwards({ enabled = true }: { enabled?: boolean } = {}) {
  const { viewer, ready } = usePublicQueryScope();
  return useRequestQuery<Response<PublicEventAwards[]>>(
    [...publicProjectKeys.awards(viewer)],
    { endpoint: PUBLIC_PROJECT_ENDPOINTS.AWARDS },
    { enabled: ready && enabled, staleTime: 1000 * 60 * 5, retry: shouldRetryPublicRequest },
  );
}

// GET public/events/:slug/awards — premiação do evento; `[]` até os resultados serem publicados.
export function usePublicEventAwards(eventSlug: string | undefined) {
  const { viewer, ready } = usePublicQueryScope();
  return useRequestQuery<Response<PublicAward[]>>(
    [...publicProjectKeys.eventAwards(eventSlug ?? "", viewer)],
    { endpoint: PUBLIC_EVENT_ENDPOINTS.AWARDS(eventSlug ?? "") },
    { enabled: ready && !!eventSlug, staleTime: 1000 * 60 * 5, retry: shouldRetryPublicRequest },
  );
}
