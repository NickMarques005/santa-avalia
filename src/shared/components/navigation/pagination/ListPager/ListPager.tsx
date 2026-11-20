import React, { useEffect } from "react";
import clsx from "clsx";
import Pagination from "@/shared/components/navigation/pagination/BasePagination";
import type { ListPagerProps } from "./types";
import styles from "./ListPager.module.scss";

// Rodapé de lista paginada no servidor: "1–6 de 8" + páginas. Fica no fim do container (margin-top: auto num pai
// flex em coluna). Some com uma página só; se a lista encolher (refetch ao vivo) e a página atual deixar de existir,
// volta para a última.
const ListPager: React.FC<ListPagerProps> = ({ meta, page, onPageChange, disabled, className }) => {
  const totalPages = meta?.totalPages ?? 1;

  useEffect(() => {
    if (meta && page > totalPages) onPageChange(totalPages);
  }, [meta, page, totalPages, onPageChange]);

  if (!meta || totalPages <= 1) return null;
  const from = (meta.page - 1) * meta.limit + 1;
  const to = Math.min(meta.total, meta.page * meta.limit);

  return (
    <div className={clsx(styles.pager, className)}>
      <span className={styles.range}>
        {from}–{to} de {meta.total}
      </span>
      <Pagination
        size="sm"
        currentPage={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
        showFirstLast={false}
        maxVisiblePages={5}
        disabled={disabled}
      />
    </div>
  );
};

export default ListPager;
