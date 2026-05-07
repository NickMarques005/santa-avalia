import { useCallback } from "react";
import { PublicProjectItemData } from "@/shared/types/features/project/project.item.types";
import { useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { stringParam } from "@/shared/lib/params/search-params.serializers";
import { useSearchParams } from "react-router-dom";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useDidMountEffect } from "@/shared/hooks/time/delay/useDidMountEffect";

const queryParam = stringParam("");

export interface UseAllProjectsSearchReturn {
  searchQuery: string;
  handleSearchChange: (value: string) => void;
  applySearch: (projects: PublicProjectItemData[]) => PublicProjectItemData[];
}

const normalize = (str: string) =>
  str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function useAllProjectsSearch(): UseAllProjectsSearchReturn {
  const setParams = useSetSearchParams();
  const [searchParams] = useSearchParams();

  // Inicializa com o valor da URL (link compartilhado, back/forward)
  const initialValue = queryParam.parse(searchParams.get("q"));

  const { search: searchQuery, onSearchChange, debouncedSearch } = useSearchInput({
    initialValue,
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

  // Filtra pela URL commitada (debouncedSearch), não pelo input imediato
  const applySearch = useCallback(
    (projects: PublicProjectItemData[]): PublicProjectItemData[] => {
      const q = normalize(debouncedSearch.trim());
      if (!q) return projects;
      return projects.filter((p) => {
        const inName = normalize(p.name).includes(q);
        const inDescription = p.description
          ? normalize(p.description).includes(q)
          : false;
        const inEvent = p.eventName
          ? normalize(p.eventName).includes(q)
          : false;
        return inName || inDescription || inEvent;
      });
    },
    [debouncedSearch]
  );

  return { searchQuery, handleSearchChange, applySearch };
}