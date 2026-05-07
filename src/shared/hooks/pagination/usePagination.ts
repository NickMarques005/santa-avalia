import { useState, useCallback } from "react";

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface UsePaginationOptions {
  initialPage?: number;
  pageSize?: number;
  scrollToTopOnChange?: boolean;
}

export interface UsePaginationReturn extends PaginationState {
  onPageChange: (page: number) => void;
  setTotalItems: (total: number) => void;
  resetPage: () => void;
  isFirstPage: boolean;
  isLastPage: boolean;
}

/**
 * usePagination
 *
 * Hook genérico de paginação preparado para integração com backend.
 * Gerencia apenas estado de navegação — não fatia arrays localmente.
 *
 * A página atual e o pageSize devem ser enviados como parâmetros
 * para o serviço de dados, que retorna o totalItems para calcular totalPages.
 */
export function usePagination({
  initialPage = 1,
  pageSize = 10,
  scrollToTopOnChange = true,
}: UsePaginationOptions = {}): UsePaginationReturn {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalItems, setTotalItems] = useState(0);

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const onPageChange = useCallback(
    (page: number) => {
      if (page < 1 || page > totalPages || page === safePage) return;
      setCurrentPage(page);
      if (scrollToTopOnChange) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [totalPages, safePage, scrollToTopOnChange],
  );

  const handleSetTotalItems = useCallback((total: number) => {
    setTotalItems(total);
  }, []);

  const resetPage = useCallback(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  return {
    currentPage: safePage,
    pageSize,
    totalItems,
    totalPages,
    onPageChange,
    setTotalItems: handleSetTotalItems,
    resetPage,
    isFirstPage: safePage === 1,
    isLastPage: safePage === totalPages,
  };
}