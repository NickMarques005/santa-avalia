import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useEffect } from "react";
import { useSearchParam } from "@/shared/hooks/params/useSearchParam";
import { numberParam } from "@/shared/lib/params/search-params.serializers";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";

export const PROJECTS_PER_PAGE = GRID_PAGE_SIZE;

const pageParam = numberParam(1);

/** Página atual (?page=N). Lida ANTES da query (vai como `page`); o total só chega depois, em `useAllProjectsPagination`. */
export const useAllProjectsPageParam = (): number => useSearchParam("page", pageParam)[0];

export interface UseAllProjectsPaginationReturn {
  /** Página atual (?page=N) — vai direto como `page` da API. */
  currentPage: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}

/**
 * Paginação server-side derivada da URL (?page=N).
 * `total` vem da API (`result.total`; `undefined` enquanto a 1ª página não chegou). Os outros hooks já
 * limpam ?page ao mudar filtros, então não há resetPage aqui.
 */
export function useAllProjectsPagination(
  total: number | undefined,
  itemsPerPage = PROJECTS_PER_PAGE
): UseAllProjectsPaginationReturn {
  const [currentPage, setPage] = useSearchParam("page", pageParam);

  const totalPages = Math.max(1, Math.ceil((total ?? 0) / itemsPerPage));

  // ?page fora do intervalo (link antigo, lista que encolheu) ⇒ volta à primeira página.
  useEffect(() => {
    if (total !== undefined && currentPage > totalPages) setPage(1);
  }, [total, currentPage, totalPages, setPage]);

  const handlePageChange = (page: number) => {
    setPage(page);
    document
      .getElementById(MAIN_LAYOUT_SCROLL_ID)
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { currentPage, totalPages, handlePageChange };
}
