import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useCallback, useEffect, useRef } from "react";
import { usePublicEventProjects } from "@/features/projects/services/public";
import type { PublicProjectItem } from "@/features/projects/types/project.public.types";
import type { ProjectSortType } from "@/features/projects/types/project-controls.types";
import { useSearchParam } from "@/shared/hooks/params/useSearchParam";
import { numberParam } from "@/shared/lib/params/search-params.serializers";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";
import { getPublicErrorKind } from "@/shared/utils/server/publicRequestError";

export const PROJECTS_PER_PAGE = GRID_PAGE_SIZE;

const pageParam = numberParam(1);

export interface UseEventProjectsOptions {
  /** Resultados do evento publicados: a lista passa a vir ordenada por nota (ranking). */
  resultsPublished?: boolean;
  /** Só busca quando a aba está liberada (`display.showProjects`). */
  enabled?: boolean;
}

export interface UseEventProjectsReturn {
  /** Projetos da página atual */
  projects: PublicProjectItem[];
  /** Total no servidor (badge "N projetos") */
  total: number;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
  // paginação
  currentPage: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}

/**
 * Projetos públicos de um evento (`GET /public/events/:slug/projects`) com paginação no servidor derivada da URL
 * (?page=N). Fetch lazy: o hook só existe na sub-rota "Projetos".
 *
 * Ordenação: com os resultados publicados a lista vem por NOTA (melhor primeiro — o ranking do evento); sem
 * resultados, do mais recente. A ordenação por nota só é aceita pela API para evento publicado, então o `sort`
 * nunca revela posição de evento fechado.
 */
export function useEventProjectsBehavior(
  slug: string | undefined,
  { resultsPublished = false, enabled = true }: UseEventProjectsOptions = {},
  itemsPerPage = PROJECTS_PER_PAGE
): UseEventProjectsReturn {
  const [page, setPage] = useSearchParam("page", pageParam);
  const sort: ProjectSortType = resultsPublished ? "gradeDesc" : "dateDesc";

  const query = usePublicEventProjects({ slug, page, limit: itemsPerPage, sort, enabled });

  const total = query.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / itemsPerPage));

  // Trocou de evento: volta à página 1 (o ?page= é da URL e sobrevive à navegação entre eventos).
  const lastSlugRef = useRef(slug);
  useEffect(() => {
    if (lastSlugRef.current === slug) return;
    lastSlugRef.current = slug;
    setPage(1);
  }, [slug, setPage]);

  // ?page fora do intervalo (link antigo, lista que encolheu) ⇒ volta à primeira página.
  useEffect(() => {
    if (query.data && page > totalPages) setPage(1);
  }, [query.data, page, totalPages, setPage]);

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    document
      .getElementById(MAIN_LAYOUT_SCROLL_ID)
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  const isError = query.isError;

  return {
    projects: query.data?.data ?? [],
    total,
    isLoading: query.isPending,
    isFetching: query.isFetching,
    isError,
    errorMessage: isError
      ? getPublicErrorKind(query.error) === "rate_limited"
        ? "Muitas requisições em pouco tempo. Aguarde alguns instantes."
        : "Não foi possível carregar os projetos."
      : null,
    refetch,
    currentPage: Math.min(page, totalPages),
    totalPages,
    handlePageChange,
  };
}
