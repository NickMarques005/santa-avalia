import { useCallback, useMemo, useState } from "react";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export function useEventDisciplineSelection() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggle = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clearSelection = useCallback(() => setSelectedIds(new Set()), []);

  const togglePageSelection = useCallback((pageItems: EditDisciplineItem[]) => {
    setSelectedIds((prev) => {
      const pageIds = pageItems.map((item) => item.id);
      const allSelected = pageIds.every((id) => prev.has(id));
      const next = new Set(prev);
      pageIds.forEach((id) => (allSelected ? next.delete(id) : next.add(id)));
      return next;
    });
  }, []);

  const isPageFullySelected = useCallback(
    (pageItems: EditDisciplineItem[]) =>
      pageItems.length > 0 && pageItems.every((item) => selectedIds.has(item.id)),
    [selectedIds],
  );

  const selection = useMemo(
    () => ({ selectedIds, toggle, count: selectedIds.size }),
    [selectedIds, toggle],
  );

  return { selection, clearSelection, togglePageSelection, isPageFullySelected };
}