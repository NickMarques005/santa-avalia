import { useState, useCallback } from "react";

export const useEvaluationControls = (initial?: {
  sort?: string;
  period?: string;
  search?: string;
}) => {
  const [sortValue, setSortValue] = useState<string>(initial?.sort ?? "recent_edit");
  const [periodValue, setPeriodValue] = useState<string>(initial?.period ?? "any");
  const [search, setSearch] = useState<string>(initial?.search ?? "");

  const onSearch = useCallback((term?: string) => {
    console.debug("search submitted:", term ?? search);
  }, [search]);

  return {
    sortValue,
    setSortValue,
    periodValue,
    setPeriodValue,
    search,
    setSearch,
    onSearch,
  } as const;
};