import { useCallback, useMemo, useState } from "react";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useBrowseStorage } from "@/features/admin/services/operations/adminStorage.api";
import type { StorageFileKind, StorageFileSort } from "@/features/admin/types/adminOperations.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { BROWSE_PAGE_SIZE } from "@/features/admin/helpers/fileDisplay";
import { useFileSelection } from "@/features/admin/hooks/useFileSelection";

// Estado da aba Navegar para a pasta aberta: busca, tipo, ordenação, página, grade/lista, seleção e arquivo em destaque.
// Tipo e ordenação valem para qualquer pasta; busca, página, seleção e destaque recomeçam a cada pasta (`resetFolder`).
export const useStorageBrowser = (prefix: string) => {
  const [search, setSearch] = useState("");
  const [kind, setKind] = useState<StorageFileKind>();
  const [sort, setSort] = useState<StorageFileSort>("recent");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<RenderViewType>("grid");
  const [activeKey, setActiveKey] = useState<string>();
  const debouncedSearch = useDebouncedValue(search, 350).trim();

  const query = useBrowseStorage({ prefix, page, limit: BROWSE_PAGE_SIZE, sort, kind, q: debouncedSearch || undefined });
  const items = useMemo(() => query.data?.items ?? [], [query.data]);
  const selection = useFileSelection(items);
  const { clearSelection } = selection;

  // Mudou o conjunto de resultados: volta à primeira página e solta seleção e destaque.
  const restart = useCallback(() => {
    setPage(1);
    setActiveKey(undefined);
    clearSelection();
  }, [clearSelection]);

  return {
    ...selection,
    query,
    items,
    search,
    setSearch: (value: string) => {
      setSearch(value);
      restart();
    },
    kind,
    setKind: (value: StorageFileKind | undefined) => {
      setKind(value);
      restart();
    },
    sort,
    setSort: (value: StorageFileSort) => {
      setSort(value);
      restart();
    },
    hasFilters: Boolean(search.trim() || kind),
    clearFilters: () => {
      setSearch("");
      setKind(undefined);
      restart();
    },
    resetFolder: () => {
      setSearch("");
      restart();
    },
    page,
    setPage: (value: number) => {
      setPage(value);
      setActiveKey(undefined);
    },
    view,
    setView,
    activeFile: items.find((file) => file.key === activeKey),
    setActiveKey,
  };
};
