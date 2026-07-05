import { useCallback, useEffect, useState } from "react";
import { InvitationFilterType } from "@/shared/constants/options/dropdown/invitation/userInvitationFilterDropdown.options";
import { RequestStatusFilterType } from "@/shared/types/features/request/request.types";
import { InvitationSortType } from "@/shared/types/features/admin/adminRequest.filters.types";

const SEARCH_DEBOUNCE_MS = 400;

export interface UseRequestFiltersReturn {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  debouncedSearch: string;
  filterBy: InvitationFilterType;
  setFilterBy: (v: InvitationFilterType) => void;
  sortBy: InvitationSortType;
  setSortBy: (v: InvitationSortType) => void;
  statusFilter: RequestStatusFilterType;
  setStatusFilter: (v: RequestStatusFilterType) => void;
}

export function useRequestFilters(): UseRequestFiltersReturn {
  const [searchQuery, setSearchQueryRaw] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterBy, setFilterByRaw] = useState<InvitationFilterType>("all");
  const [sortBy, setSortByRaw] = useState<InvitationSortType>("dateDesc");
  const [statusFilter, setStatusFilterRaw] =
    useState<RequestStatusFilterType>("pending");

  useEffect(() => {
    const t = setTimeout(
      () => setDebouncedSearch(searchQuery.trim()),
      SEARCH_DEBOUNCE_MS,
    );
    return () => clearTimeout(t);
  }, [searchQuery]);

  const setSearchQuery = useCallback((v: string) => setSearchQueryRaw(v), []);
  const setFilterBy = useCallback(
    (v: InvitationFilterType) => setFilterByRaw(v),
    [],
  );
  const setSortBy = useCallback((v: InvitationSortType) => setSortByRaw(v), []);

  const setStatusFilter = useCallback((v: RequestStatusFilterType) => {
    setStatusFilterRaw(v);
    setFilterByRaw("all");
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    debouncedSearch,
    filterBy,
    setFilterBy,
    sortBy,
    setSortBy,
    statusFilter,
    setStatusFilter,
  };
}
