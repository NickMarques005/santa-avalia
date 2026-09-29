import { useEffect, useMemo, useState } from "react";
import type { AdminUserStatus } from "@/features/admin/types/adminUser.types";

const SEARCH_DEBOUNCE_MS = 400;

export interface UseAdminUserFiltersReturn {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  selectedCategory: string;
  setSelectedCategory: (v: string) => void;
  debouncedSearch: string;
  statusFilter: AdminUserStatus | undefined;
  emailUnverifiedOnly: boolean;
  toggleEmailUnverifiedOnly: () => void;
  isEmailVerifiedFilter: boolean | undefined;
}

export function useAdminUserFilters(): UseAdminUserFiltersReturn {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [emailUnverifiedOnly, setEmailUnverifiedOnly] = useState(false);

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

  const toggleEmailUnverifiedOnly = () => setEmailUnverifiedOnly((prev) => !prev);

  const isEmailVerifiedFilter = emailUnverifiedOnly ? false : undefined;

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    debouncedSearch,
    statusFilter,
    emailUnverifiedOnly,
    toggleEmailUnverifiedOnly,
    isEmailVerifiedFilter,
  };
}