import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./Pagination.module.scss";
import { PaginationProps } from "./types";
import {
  FaAnglesLeft,
  FaAnglesRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  maxVisiblePages = 8,
  showFirstLast = true,
  disabled = false,
  className,
  size = "md",
  variant = "primary"
}) => {
  // Calcula quais páginas devem ser exibidas
  const visiblePages = useMemo(() => {
    if (totalPages <= maxVisiblePages) {
      // Se total de páginas cabe no limite, mostra todas
      return Array.from(
        {
          length: totalPages,
        },
        (_, i) => i + 1,
      );
    }
    const pages: (number | "ellipsis")[] = [];
    const halfVisible = Math.floor(maxVisiblePages / 2);

    // Sempre mostra primeira página
    pages.push(1);
    let startPage: number;
    let endPage: number;
    if (currentPage <= halfVisible + 1) {
      startPage = 2;
      endPage = maxVisiblePages - 1;
    } else if (currentPage >= totalPages - halfVisible) {
      startPage = totalPages - maxVisiblePages + 2;
      endPage = totalPages - 1;
    } else {
      startPage = currentPage - halfVisible + 1;
      endPage = currentPage + halfVisible - 1;
    }

    // Adiciona ellipsis no início se necessário
    if (startPage > 2) {
      pages.push("ellipsis");
    }

    // Adiciona páginas do meio
    for (let i = startPage; i <= endPage; i++) {
      if (i > 1 && i < totalPages) {
        pages.push(i);
      }
    }

    // Adiciona ellipsis no fim
    if (endPage < totalPages - 1) {
      pages.push("ellipsis");
    }

    // Sempre mostra última página
    if (totalPages > 1) {
      pages.push(totalPages);
    }
    return pages;
  }, [currentPage, totalPages, maxVisiblePages]);
  const handlePageChange = (page: number) => {
    if (disabled || page === currentPage || page < 1 || page > totalPages) {
      return;
    }
    onPageChange(page);
  };
  const handleFirst = () => handlePageChange(1);
  const handleLast = () => handlePageChange(totalPages);
  const handlePrevious = () => handlePageChange(currentPage - 1);
  const handleNext = () => handlePageChange(currentPage + 1);
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;
  if (totalPages <= 1) {
    return null;
  }
  return (
    <nav
      className={clsx(
        styles.pagination,
        styles[size],
        variant && styles[`variant-${variant}`],
        className,
      )}
      aria-label="Navegação de páginas"
    >
      {showFirstLast && totalPages > maxVisiblePages && (
        <button
          type="button"
          onClick={handleFirst}
          disabled={disabled || isFirstPage}
          className={clsx(styles.button, styles.navButton)}
          aria-label="Primeira página"
          title="Primeira página"
        >
          <FaAnglesLeft
            size={size === "sm" ? 14 : size === "lg" ? 18 : 16}
            color="currentColor"
          />
        </button>
      )}

      <button
        type="button"
        onClick={handlePrevious}
        disabled={disabled || isFirstPage}
        className={clsx(styles.button, styles.navButton)}
        aria-label="Página anterior"
        title="Página anterior"
      >
        <FaChevronLeft
          size={size === "sm" ? 14 : size === "lg" ? 18 : 16}
          color="currentColor"
        />
      </button>

      <div className={styles.pages}>
        {visiblePages.map((page, index) => {
          if (page === "ellipsis") {
            return (
              <span key={`ellipsis-${index}`} className={styles.ellipsis}>
                ...
              </span>
            );
          }
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              disabled={disabled}
              className={clsx(styles.button, styles.pageButton, {
                [styles.active]: isActive,
              })}
              aria-label={`Página ${page}`}
              aria-current={isActive ? "page" : undefined}
              title={`Página ${page}`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleNext}
        disabled={disabled || isLastPage}
        className={clsx(styles.button, styles.navButton)}
        aria-label="Próxima página"
        title="Próxima página"
      >
        <FaChevronRight
          size={size === "sm" ? 14 : size === "lg" ? 18 : 16}
          color="currentColor"
        />
      </button>

      {showFirstLast && totalPages > maxVisiblePages && (
        <button
          type="button"
          onClick={handleLast}
          disabled={disabled || isLastPage}
          className={clsx(styles.button, styles.navButton)}
          aria-label="Última página"
          title="Última página"
        >
          <FaAnglesRight
            size={size === "sm" ? 14 : size === "lg" ? 18 : 16}
            color="currentColor"
          />
        </button>
      )}
    </nav>
  );
};
export default Pagination;
