import { useState } from "react";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import type { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";

export type AvailableEventCategory = "all" | "published" | "draft";

export function useAvailableEventsFilters() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<AvailableEventCategory>("all");
  const [statusFilter, setStatusFilter] = useState<
    EventLifecycleFilterValue | undefined
  >(undefined);
  // Filtra por data de início do evento ("Quando")
  const [periodFilter, setPeriodFilter] = useState<
    GlobalPeriodFilterValue | undefined
  >(undefined);
  // Filtra por data de última modificação ("Atualizado")
  const [updatedFilter, setUpdatedFilter] = useState<
    GlobalPeriodFilterValue | undefined
  >(undefined);

  const isFilterActive =
    selectedCategory !== "all" ||
    Boolean(searchQuery.trim()) ||
    statusFilter !== undefined ||
    periodFilter !== undefined ||
    updatedFilter !== undefined;

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    statusFilter,
    setStatusFilter,
    periodFilter,
    setPeriodFilter,
    updatedFilter,
    setUpdatedFilter,
    isFilterActive,
  };
}
