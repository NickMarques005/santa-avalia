import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useRetainedValue } from "@/shared/hooks/data/useRetainedValue";
import { useFormBinList, useFormBinMutations } from "@/features/form/services/bin/useFormBin.api";
import type { FormBinItem, FormBinSort } from "@/features/form/types/formBin.types";

const PAGE_SIZE = 12;

// Dados da lixeira (lista paginada + stats), filtros e seleção em lote. `eventId` null = lixeira da biblioteca.
export function useFormBinBehavior(eventId: string | null) {
  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput();
  const [sort, setSort] = useState<FormBinSort>("recent");
  const [page, setPage] = useState(1);

  // Volta para a primeira página quando a busca ou a ordenação mudam
  useEffect(() => setPage(1), [debouncedSearch, sort]);

  const listQuery = useFormBinList({ eventId, page, limit: PAGE_SIZE, search: debouncedSearch, sort });
  const mutations = useFormBinMutations(eventId);

  const items = useMemo(() => listQuery.data?.data ?? [], [listQuery.data]);
  const total = listQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // Stats não somem enquanto a página seguinte carrega
  const stats = useRetainedValue(listQuery.data?.meta?.stats);

  const isFilterActive = debouncedSearch.trim().length > 0;
  const resetFilters = useCallback(() => {
    clearSearch();
    setSort("recent");
  }, [clearSearch]);

  // Seleção em lote (restaurar / excluir definitivamente vários)
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const isPageFullySelected = items.length > 0 && items.every((item) => selectedIds.has(item.id));
  const togglePageSelection = useCallback(() => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      const allSelected = items.every((item) => prev.has(item.id));
      items.forEach((item: FormBinItem) => (allSelected ? next.delete(item.id) : next.add(item.id)));
      return next;
    });
  }, [items]);

  const enterSelectionMode = useCallback(() => setSelectionMode(true), []);
  const exitSelectionMode = useCallback(() => {
    setSelectionMode(false);
    setSelectedIds(new Set());
  }, []);

  return {
    items,
    total,
    stats,
    isLoading: listQuery.isLoading,
    isFetching: listQuery.isFetching,
    filters: { search, onSearchChange, sort, setSort, isFilterActive, resetFilters },
    pagination: { currentPage: page, totalPages, onPageChange: setPage },
    selection: {
      selectionMode,
      selectedIds,
      selectedCount: selectedIds.size,
      isPageFullySelected,
      toggleSelect,
      togglePageSelection,
      enterSelectionMode,
      exitSelectionMode,
    },
    mutations,
  };
}

export type FormBinBehavior = ReturnType<typeof useFormBinBehavior>;
