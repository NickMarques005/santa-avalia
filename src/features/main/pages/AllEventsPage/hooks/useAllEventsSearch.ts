import { useCallback } from "react";
import { useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { stringParam } from "@/shared/lib/params/search-params.serializers";
import { useSearchParams } from "react-router-dom";
import { useDidMountEffect } from "@/shared/hooks/time/delay/useDidMountEffect";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

const queryParam = stringParam("");

export interface UseAllEventsSearchReturn {
  /** Valor do input (imediato). */
  searchQuery: string;
  /**
   * Busca aplicada = `?q=` da URL (já debounced) — é o que vai para a API (`search`; a busca sem acento é do
   * backend). Vem da URL, e não do valor debounced direto, porque o `q` e o reset de `page` mudam na MESMA
   * navegação: a query muda uma vez só, em vez de buscar (busca nova + página velha) e logo depois a página 1.
   */
  appliedSearch: string;
  handleSearchChange: (value: string) => void;
}

export function useAllEventsSearch(): UseAllEventsSearchReturn {
  const setParams = useSetSearchParams();
  const [searchParams] = useSearchParams();

  const appliedSearch = queryParam.parse(searchParams.get("q"));

  const {
    search: searchQuery,
    onSearchChange,
    debouncedSearch,
  } = useSearchInput({
    initialValue: appliedSearch,
    debounceMs: 400,
  });

  // Quando o valor debounced muda, sincroniza com a URL
  useDidMountEffect(() => {
    setParams({
      q: debouncedSearch.trim() === "" ? null : debouncedSearch,
      page: null,
    });
  }, [debouncedSearch]);

  const handleSearchChange = useCallback(
    (value: string) => onSearchChange(value),
    [onSearchChange],
  );

  return { searchQuery, appliedSearch, handleSearchChange };
}
