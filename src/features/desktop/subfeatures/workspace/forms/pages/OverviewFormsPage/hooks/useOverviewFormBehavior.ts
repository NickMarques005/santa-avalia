// useOverviewFormBehavior.ts
import { useCallback, useState } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { FormOverviewItem } from "@/features/form/types/form.item.types";
import { mockOverviewForms } from "../../../mocks/overviewFormsMockData";

interface UseOverviewFormBehaviorOptions {
  initialItems?: FormOverviewItem[];
}

export function useOverviewFormBehavior(options: UseOverviewFormBehaviorOptions = {}) {
  const { initialItems = mockOverviewForms } = options;

  const [items, setItems] = useState<FormOverviewItem[]>(initialItems);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput();

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    // TODO: chamada API — GET /forms/overview
    await new Promise((resolve) => setTimeout(resolve, 400));
    setIsRefreshing(false);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    // TODO: chamada API — DELETE /forms/:id
  }, []);

  const archiveItem = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "archived" as const, isPublished: false } : item)),
    );
    // TODO: chamada API — PATCH /forms/:id { status: "archived" }
  }, []);

  return {
    items,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    refresh,
    removeItem,
    archiveItem,
  };
}