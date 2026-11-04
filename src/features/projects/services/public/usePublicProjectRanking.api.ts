import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type {
  PublicProjectRankingItem,
  PublicProjectRankingMeta,
} from "@/features/projects/types/project.public.types";
import { publicProjectKeys } from "./publicProject.keys";

// Envelope do ranking: `data` = itens, `meta` = { event, limit } (não é a paginação padrão).
export type PublicProjectRankingResponse = Response<
  PublicProjectRankingItem[],
  PublicProjectRankingMeta
>;

export interface UsePublicProjectRankingParams {
  /** Máx. 20 na API. */
  limit?: number;
  enabled?: boolean;
}

// GET public/projects/ranking — top N da landing de projetos. Vem `[]` e `meta.event: null` até os resultados
// serem liberados (Fase 6): a tela esconde a seção. Mantém o envelope (a tela precisa de `meta.event`).
export function usePublicProjectRanking({
  limit = 10,
  enabled = true,
}: UsePublicProjectRankingParams = {}): UseQueryResult<PublicProjectRankingResponse, Error> {
  const { viewer, ready } = usePublicQueryScope();

  return useRequestQuery<PublicProjectRankingResponse>(
    [...publicProjectKeys.ranking({ limit }, viewer)],
    { endpoint: PUBLIC_PROJECT_ENDPOINTS.RANKING, queryParams: { limit } },
    {
      enabled: ready && enabled,
      staleTime: 1000 * 60 * 5,
      retry: shouldRetryPublicRequest,
    },
  );
}

export default usePublicProjectRanking;
