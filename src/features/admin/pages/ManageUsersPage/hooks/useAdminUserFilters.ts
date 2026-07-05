import { useEffect, useMemo, useState } from "react";
import type { AdminUserStatus } from "@/shared/types/features/admin/adminUser.types";

const SEARCH_DEBOUNCE_MS = 400;

export interface UseAdminUserFiltersReturn {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  selectedCategory: string;
  setSelectedCategory: (v: string) => void;
  debouncedSearch: string;
  statusFilter: AdminUserStatus | undefined;
}

export function useAdminUserFilters(): UseAdminUserFiltersReturn {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(
      () => setDebouncedSearch(searchQuery.trim()),
      SEARCH_DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const statusFilter = useMemo<AdminUserStatus | undefined>(
    () => (selectedCategory !== "all" ? (selectedCategory as AdminUserStatus) : undefined),
    [selectedCategory],
  );

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    debouncedSearch,
    statusFilter,
  };
}