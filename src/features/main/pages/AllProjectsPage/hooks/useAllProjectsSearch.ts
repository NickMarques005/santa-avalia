import { useCallback } from "react";
import { useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { stringParam } from "@/shared/lib/params/search-params.serializers";
import { useSearchParams } from "react-router-dom";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useDidMountEffect } from "@/shared/hooks/time/delay/useDidMountEffect";

const queryParam = stringParam("");

export interface UseAllProjectsSearchReturn {
  /** Valor do input (imediato). */
  searchQuery: string;
  /**
   * Busca aplicada = `?q=` da URL (já debounced) — é o que vai para a API (`search`: nome, descrição e nome do
   * evento, sem acento — tudo no backend). Vem da URL, e não do valor debounced direto, porque o `q` e o reset de
   * `page` mudam na MESMA navegação: a query muda uma vez só.
   */
  appliedSearch: string;
  handleSearchChange: (value: string) => void;
}

export function useAllProjectsSearch(): UseAllProjectsSearchReturn {
  const setParams = useSetSearchParams();
  const [searchParams] = useSearchParams();

  // Inicializa com o valor da URL (link compartilhado, back/forward)
  const appliedSearch = queryParam.parse(searchParams.get("q"));

  const { search: searchQuery, onSearchChange, debouncedSearch } = useSearchInput({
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
    [onSearchChange]
  );

  return { searchQuery, appliedSearch, handleSearchChange };
}
