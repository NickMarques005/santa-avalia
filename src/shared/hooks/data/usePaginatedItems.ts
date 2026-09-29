import { useEffect, useMemo, useState } from "react";

// Pagina uma lista já carregada no client (sem ida ao servidor) — usado
// pelas seções "X vinculados" (projetos/disciplinas/formulários) que
// recebem a lista inteira de uma vez e só precisam fatiar pra exibição.
export function usePaginatedItems<T>(items: T[], pageSize = 10) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  return { page, setPage, totalPages, pageItems };
}
