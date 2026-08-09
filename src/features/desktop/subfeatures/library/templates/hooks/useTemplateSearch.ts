import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

export function useTemplateSearch() {
  const { search, handleSearch, onSearchChange } = useSearchInput();

  return {
    value: search,
    onSearch: handleSearch,
    onSearchChange,
  } as const;
}
