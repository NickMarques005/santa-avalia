import { useEffect, useState } from "react";

const SEARCH_DEBOUNCE_MS = 400;

export interface UseBinUserFiltersReturn {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  debouncedSearch: string;
}

export function useBinUserFilters(): UseBinUserFiltersReturn {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(
      () => setDebouncedSearch(searchQuery.trim()),
      SEARCH_DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return { searchQuery, setSearchQuery, debouncedSearch };
}
