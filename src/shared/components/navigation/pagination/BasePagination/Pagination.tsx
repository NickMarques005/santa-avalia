import React, { useMemo, useRef, useState, useEffect } from "react";
import clsx from "clsx";
import styles from "./Pagination.module.scss";
import { PaginationProps } from "./types";
import {
  FaAnglesLeft,
  FaAnglesRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";

// largura aproximada de cada botao por size, em px — usada so para calcular
// quantos itens cabem no container real, nao para estilizar (isso continua
// 100% no SCSS). valores espelham .sm/.md/.lg do module.
const BUTTON_WIDTH: Record<"sm" | "md" | "lg", number> = {
  sm: 36,
  md: 44,
  lg: 54,
};

const GAP_PX = 8;

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  maxVisiblePages = 8,
  showFirstLast = true,
  disabled = false,
  className,
  size = "md",
  variant = "primary",
}) => {
  const navRef = useRef<HTMLElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) setContainerWidth(width);
    });
    ro.observe(el);
    setContainerWidth(el.clientWidth);

    return () => ro.disconnect();
  }, []);

  // decide, a partir da largura real disponivel, quantos botoes de pagina
  // cabem e se ha espaco para os botoes de primeira/ultima pagina. degrada
  // em ordem: primeiro esconde first/last (menos essenciais), so depois
  // reduz a quantidade de paginas numeradas visiveis.
  const { effectiveMaxVisible, effectiveShowFirstLast } = useMemo(() => {
    const buttonWidth = BUTTON_WIDTH[size];
    const wantsFirstLast = showFirstLast && totalPages > maxVisiblePages;

    if (!containerWidth) {
      return {
        effectiveMaxVisible: maxVisiblePages,
        effectiveShowFirstLast: wantsFirstLast,
      };
    }

    // sempre reservados: prev + next
    const fixedButtons = 2 + (wantsFirstLast ? 2 : 0);
    const fixedWidth = fixedButtons * (buttonWidth + GAP_PX);
    const availableForPages = containerWidth - fixedWidth;
    const fitsWithFirstLast = Math.max(
      1,
      Math.floor(availableForPages / (buttonWidth + GAP_PX)),
    );

    if (fitsWithFirstLast >= 3 || !wantsFirstLast) {
      return {
        effectiveMaxVisible: Math.min(maxVisiblePages, fitsWithFirstLast),
        effectiveShowFirstLast: wantsFirstLast,
      };
    }

    // nao coube com first/last — tenta de novo sem eles antes de cortar
    // mais paginas numeradas, que sao mais uteis que os atalhos de extremo
    const fixedWidthNoFirstLast = 2 * (buttonWidth + GAP_PX);
    const fitsWithoutFirstLast = Math.max(
      1,
      Math.floor(
        (containerWidth - fixedWidthNoFirstLast) / (buttonWidth + GAP_PX),
      ),
    );

    return {
      effectiveMaxVisible: Math.min(maxVisiblePages, fitsWithoutFirstLast),
      effectiveShowFirstLast: false,
    };
  }, [containerWidth, maxVisiblePages, showFirstLast, totalPages, size]);

  // Calcula quais páginas devem ser exibidas
  const visiblePages = useMemo(() => {
    if (totalPages <= effectiveMaxVisible) {
      // Se total de páginas cabe no limite, mostra todas
      return Array.from(
        {
          length: totalPages,
        },
        (_, i) => i + 1,
      );
    }
    const pages: (number | "ellipsis")[] = [];
    const halfVisible = Math.floor(effectiveMaxVisible / 2);

    // Sempre mostra primeira página
    pages.push(1);
    let startPage: number;
    let endPage: number;
    if (currentPage <= halfVisible + 1) {
      startPage = 2;
      endPage = effectiveMaxVisible - 1;
    } else if (currentPage >= totalPages - halfVisible) {
      startPage = totalPages - effectiveMaxVisible + 2;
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
  }, [currentPage, totalPages, effectiveMaxVisible]);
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
      ref={navRef}
      className={clsx(
        styles.pagination,
        styles[size],
        variant && styles[`variant-${variant}`],
        className,
      )}
      aria-label="Navegação de páginas"
    >
      {effectiveShowFirstLast && (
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

      {effectiveShowFirstLast && (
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
