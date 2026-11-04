import { useCallback, useMemo, useState } from "react";
import type { StorageListItem } from "@/features/admin/types/adminOperations.types";

// Seleção em lote de arquivos (atravessa páginas); `items` é a página atual, usada pelo "selecionar todos".
export const useFileSelection = (items: StorageListItem[]) => {
  const [selected, setSelected] = useState<Map<string, StorageListItem>>(new Map());

  const toggle = useCallback((file: StorageListItem) => {
    setSelected((current) => {
      const next = new Map(current);
      if (!next.delete(file.key)) next.set(file.key, file);
      return next;
    });
  }, []);

  const togglePage = useCallback(() => {
    setSelected((current) => {
      const next = new Map(current);
      if (items.every((file) => next.has(file.key))) items.forEach((file) => next.delete(file.key));
      else items.forEach((file) => next.set(file.key, file));
      return next;
    });
  }, [items]);

  const clearSelection = useCallback(() => setSelected(new Map()), []);

  return {
    selected,
    selectedFiles: useMemo(() => [...selected.values()], [selected]),
    toggle,
    togglePage,
    clearSelection,
    allSelected: items.length > 0 && items.every((file) => selected.has(file.key)),
  };
};
