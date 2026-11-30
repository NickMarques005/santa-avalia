import React from "react";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import styles from "./ArrowPager.module.scss";

interface ArrowPagerProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Texto à esquerda, ex.: "1–4 de 9". Sem ele, só os controles. */
  rangeLabel?: React.ReactNode;
  className?: string;
}

// Paginação compacta "‹ 1 / 3 ›" — some com uma página só.
const ArrowPager: React.FC<ArrowPagerProps> = ({
  page,
  totalPages,
  onPageChange,
  rangeLabel,
  className,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className={clsx(styles.row, className)}>
      {rangeLabel && <span className={styles.range}>{rangeLabel}</span>}
      <div className={styles.pager}>
        <button
          type="button"
          aria-label="Página anterior"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <LuChevronLeft size={14} />
        </button>
        <span aria-live="polite">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          aria-label="Próxima página"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <LuChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default ArrowPager;
