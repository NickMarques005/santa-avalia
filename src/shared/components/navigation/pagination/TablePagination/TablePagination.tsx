import React from "react";
import clsx from "clsx";
import styles from "./TablePagination.module.scss";
import { TablePaginationProps } from "./types";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const TablePagination: React.FC<TablePaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  disabled = false,
  className,
}) => {
  const from =
    totalItems === 0
      ? 0
      : Math.min((currentPage - 1) * pageSize + 1, totalItems);
  const to = Math.min(currentPage * pageSize, totalItems);

  const isFirst = currentPage === 1;
  const isLast = currentPage >= totalPages;

  const handlePrev = () => {
    if (!disabled && !isFirst) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (!disabled && !isLast) onPageChange(currentPage + 1);
  };

  return (
    <div className={clsx(styles.pagination, className)} aria-label="Paginação">
      <span className={styles.label}>
        {from}–{to} de {totalItems}
      </span>

      <div className={styles.controls}>
        <button
          type="button"
          onClick={handlePrev}
          disabled={disabled || isFirst}
          className={styles.arrow}
          aria-label="Página anterior"
          title="Página anterior"
        >
          <FaChevronLeft size={12} color="currentColor" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={disabled || isLast}
          className={styles.arrow}
          aria-label="Próxima página"
          title="Próxima página"
        >
          <FaChevronRight size={12} color="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default TablePagination;
