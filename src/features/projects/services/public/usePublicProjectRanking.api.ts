import type { UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicProjectEventRanking } from "@/features/projects/types/project.public.types";
import { publicProjectKeys } from "./publicProject.keys";

export type PublicProjectRankingResponse = Response<
  PublicProjectEventRanking[],
  { limit: number }
>;

export interface UsePublicProjectRankingParams {
  /** Máx. 20 na API. */
  limit?: number;
  enabled?: boolean;
}

// GET public/projects/ranking — um top N por evento com resultados publicados nos últimos 3 meses (até 10
// eventos, do publicado mais recente ao mais antigo). Vem `[]` quando não há nenhum: a tela esconde a seção.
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
