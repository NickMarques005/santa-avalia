import { useCallback, useMemo, useState } from "react";
import { useListStorageFiles } from "@/features/admin/services/operations/adminStorage.api";
import type { StorageFilesQuery } from "@/features/admin/types/adminOperations.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { FILES_PAGE_SIZE } from "@/features/admin/helpers/fileDisplay";
import { useFileSelection } from "@/features/admin/hooks/useFileSelection";

type Filters = Omit<StorageFilesQuery, "page" | "limit">;

// Estado da tabela "Arquivos": filtros, página, modo de exibição e seleção (que atravessa páginas).
export const useStorageFilesTable = () => {
  const [filters, setFilters] = useState<Filters>({ sort: "recent" });
  const [page, setPage] = useState(1);
  const [view, setView] = useState<RenderViewType>("list");

  const query = useListStorageFiles({ page, limit: FILES_PAGE_SIZE, ...filters });
  const items = useMemo(() => query.data?.items ?? [], [query.data]);
  const selection = useFileSelection(items);
  const { clearSelection } = selection;

  const changeFilters = useCallback(
    (patch: Partial<Filters>) => {
      setFilters((current) => ({ ...current, ...patch }));
      setPage(1);
      clearSelection();
    },
    [clearSelection],
  );

  return {
    ...selection,
    query,
    items,
    filters,
    changeFilters,
    clearFilters: () => changeFilters({ kind: undefined, status: undefined, group: undefined, sort: "recent" }),
    // "Filtros" agrupa o que não tem controle próprio na barra: status e origem.
    advancedFilterCount: [filters.status, filters.group].filter(Boolean).length,
    page,
    setPage,
    view,
    setView,
  };
};
