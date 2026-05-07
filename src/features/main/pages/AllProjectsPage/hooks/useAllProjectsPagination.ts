import { useMemo } from "react";
import { PublicProjectItemData } from "@/shared/types/features/project/project.item.types";
import { useSearchParam } from "@/shared/hooks/params/useSearchParam";
import { numberParam } from "@/shared/lib/params/search-params.serializers";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";

export const PROJECTS_PER_PAGE = 20;

const pageParam = numberParam(1);

export interface UseAllProjectsPaginationReturn {
  currentPage: number;
  totalPages: number;
  paginatedProjects: PublicProjectItemData[];
  handlePageChange: (page: number) => void;
}

/**
 * Paginação derivada da URL (?page=N).
 * Para migrar para API: remover paginatedProjects e usar currentPage
 * diretamente como parâmetro da chamada ao backend.
 */
export function useAllProjectsPagination(
  projects: PublicProjectItemData[],
  itemsPerPage = PROJECTS_PER_PAGE
): UseAllProjectsPaginationReturn {
  const [currentPage, setPage] = useSearchParam("page", pageParam);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(projects.length / itemsPerPage)),
    [projects.length, itemsPerPage]
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return projects.slice(start, start + itemsPerPage);
  }, [projects, safePage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setPage(page);
    document
      .getElementById(MAIN_LAYOUT_SCROLL_ID)
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    currentPage: safePage,
    totalPages,
    paginatedProjects,
    handlePageChange,
  };
}