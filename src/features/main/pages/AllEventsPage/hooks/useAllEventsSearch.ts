import { useCallback } from "react";
import { PublicEventItem } from "@/shared/types/features/event/event.item.types";
import { useSetSearchParams } from "@/shared/hooks/params/useSearchParam";
import { stringParam } from "@/shared/lib/params/search-params.serializers";
import { useSearchParams } from "react-router-dom";
import { useDidMountEffect } from "@/shared/hooks/time/delay/useDidMountEffect";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

const queryParam = stringParam("");

export interface UseAllEventsSearchReturn {
  searchQuery: string;
  handleSearchChange: (value: string) => void;
  applySearch: (events: PublicEventItem[]) => PublicEventItem[];
}

const normalize = (str: string) =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export function useAllEventsSearch(): UseAllEventsSearchReturn {
  const setParams = useSetSearchParams();
  const [searchParams] = useSearchParams();

  const initialValue = queryParam.parse(searchParams.get("q"));

  const {
    search: searchQuery,
    onSearchChange,
    debouncedSearch,
  } = useSearchInput({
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
    [onSearchChange],
  );

  const applySearch = useCallback(
    (events: PublicEventItem[]): PublicEventItem[] => {
      const q = normalize(debouncedSearch.trim());
      if (!q) return events;
      return events.filter((e) => {
        const inName = normalize(e.name).includes(q);
        const inLocation = e.locationName
          ? normalize(e.locationName).includes(q)
          : false;
        return inName || inLocation;
      });
    },
    [debouncedSearch],
  );

  return { searchQuery, handleSearchChange, applySearch };
}
