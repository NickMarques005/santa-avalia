import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

interface UseEvaluationsOverviewBehaviorParams {
  // Lista real do usuário (API) — a página só filtra/ordena em cima dela.
  evaluations: BaseEvaluationItem[];
  isRefreshing: boolean;
  onRefresh: () => void;
}

export function useEvaluationsOverviewBehavior({
  evaluations,
  isRefreshing,
  onRefresh,
}: UseEvaluationsOverviewBehaviorParams) {
  const { search, debouncedSearch, onSearchChange, clearSearch } =
    useSearchInput({
      debounceMs: 300,
      minLength: 1,
    });

  return {
    localEvaluations: evaluations,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    refresh: onRefresh,
  };
}
