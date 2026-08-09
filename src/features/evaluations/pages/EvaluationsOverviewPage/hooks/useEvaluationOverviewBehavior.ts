import { useCallback, useState } from "react";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

export function useEvaluationsOverviewBehavior(
  initialEvaluations: BaseEvaluationItem[],
) {
  const [localEvaluations, setLocalEvaluations] = useState(initialEvaluations);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { search, debouncedSearch, onSearchChange, clearSearch } =
    useSearchInput({
      debounceMs: 300,
      minLength: 1,
    });

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    // TODO: trocar por fetch real (GET /evaluations?...)
    await new Promise((r) => setTimeout(r, 600));
    setLocalEvaluations(initialEvaluations);
    setIsRefreshing(false);
  }, [initialEvaluations]);

  return {
    localEvaluations,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    refresh,
  };
}
