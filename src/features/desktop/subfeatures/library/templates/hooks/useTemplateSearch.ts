import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

export function useTemplateSearch() {
  const { search, debouncedSearch, handleSearch, onSearchChange, clearSearch } =
    useSearchInput({ debounceMs: 300 });

  return {
    value: search,
    // valor debounced — o que efetivamente deve alimentar a query da página
    // (o input em si usa `value`, não isso, pra não travar a digitação).
    debouncedValue: debouncedSearch,
    onSearch: handleSearch,
    onSearchChange,
    clear: clearSearch,
  } as const;
}
