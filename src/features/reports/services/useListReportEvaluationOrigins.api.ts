import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";

// Recorte do item de GET /evaluations/mine e GET /events/:id/evaluations que o
// dropdown de origem do painel de relatórios usa (o backend devolve a
// evaluation inteira, com `answers`; aqui só tipamos o que é lido). Nomes vêm
// resolvidos do servidor — `null` quando a entidade referenciada não existe mais.
export interface ReportEvaluationOrigin {
  id: string;
  status: string;
  projectName: string | null;
  evaluatorName: string | null;
  formTitle: string | null;
}

export interface UseListReportEvaluationOriginsParams {
  eventId: string;
  // Modo restrito do avaliador (RDN Relatórios §5.1): só as próprias
  // avaliações (`/evaluations/mine`). Fora dele, a visão de gestão do evento.
  restricted: boolean;
  // Busca no servidor (nome do projeto; na gestão, também do avaliador) — para eventos com mais avaliações que `limit`.
  search?: string;
  limit?: number;
  enabled?: boolean;
}

// Alimenta o "Filtro de origem" do tipo `evaluation` (100 por página + `search`).
export function useListReportEvaluationOrigins({
  eventId,
  restricted,
  search,
  limit = 100,
  enabled = true,
}: UseListReportEvaluationOriginsParams): UseQueryResult<PaginatedResult<ReportEvaluationOrigin>, Error> {
  return useQuery<PaginatedResult<ReportEvaluationOrigin>, Error>({
    queryKey: ["reports", "origin-evaluations", { eventId, restricted, limit, search: search || null }] as const,
    queryFn: () =>
      fetchPagination<ReportEvaluationOrigin>({
        endpoint: restricted
          ? EVALUATION_ENDPOINTS.LIST_MINE
          : EVALUATION_ENDPOINTS.LIST_BY_EVENT(eventId),
        query: { page: 1, limit, search: search || undefined, ...(restricted && { eventId }) },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60,
    retry: 2,
  });
}

export default useListReportEvaluationOrigins;
