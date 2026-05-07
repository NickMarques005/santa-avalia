import { useMemo } from "react";
import { PublicEventItem } from "@/shared/types/features/event/event.item.types";
import { useSearchParam } from "@/shared/hooks/params/useSearchParam";
import { numberParam } from "@/shared/lib/params/search-params.serializers";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";

export const ITEMS_PER_PAGE = 20;

const pageParam = numberParam(1);

export interface UseAllEventsPaginationReturn {
  currentPage: number;
  totalPages: number;
  paginatedEvents: PublicEventItem[];
  handlePageChange: (page: number) => void;
}

/**
 * Paginação derivada da URL (?page=N).
 * resetPage não é mais necessário — os outros hooks já limpam ?page ao mudar filtros.
 *
 * Para migrar para paginação via API: remover paginatedEvents e usar currentPage
 * diretamente como parâmetro da chamada ao backend.
 */
export function useAllEventsPagination(
  events: PublicEventItem[],
  itemsPerPage = ITEMS_PER_PAGE
): UseAllEventsPaginationReturn {
  const [currentPage, setPage] = useSearchParam("page", pageParam);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(events.length / itemsPerPage)),
    [events.length, itemsPerPage]
  );

  // Garante que currentPage nunca ultrapasse totalPages
  const safePage = Math.min(currentPage, totalPages);

  const paginatedEvents = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return events.slice(start, start + itemsPerPage);
  }, [events, safePage, itemsPerPage]);

  const handlePageChange = (page: number) => {
    setPage(page);
    document
      .getElementById(MAIN_LAYOUT_SCROLL_ID)
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    currentPage: safePage,
    totalPages,
    paginatedEvents,
    handlePageChange,
  };
}