import { useEffect, useMemo, useState } from "react";
import { useGetTemplateDisciplines } from "@/resources/api/services/template/discipline";
import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";

export function useTemplateDisciplinesForEventCreation({
  initialSearch = "",
  limit = 12,
  enabled = true,
  debounceMs = 600,
}: {
  initialSearch?: string;
  limit?: number;
  enabled?: boolean;
  debounceMs?: number;
} = {}) {
  const [search, setSearch] = useState(initialSearch);
  const [debounced, setDebounced] = useState(search);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), debounceMs);
    return () => clearTimeout(t);
  }, [search, debounceMs]);

  const query = useGetTemplateDisciplines({
    search: debounced,
    limit,
    enabled,
  });

  const rawItems = useMemo(() => {
    return query.data?.pages.flatMap((p) => p.data ?? []) ?? [];
  }, [query.data]);

  const templates = useMemo<TemplateDiscipline[]>(
    () => rawItems as TemplateDiscipline[],
    [rawItems]
  );

  console.log(templates);

  return {
    templates,
    search,
    setSearch,
    // react-query flags
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isFetchingNextPage: query.isFetchingNextPage ?? query.isFetching,
    fetchNextPage: query.fetchNextPage,
    hasNextPage: query.hasNextPage,
    refetch: query.refetch,
  };
}

export default useTemplateDisciplinesForEventCreation;