import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

interface UseMyEvaluationsBehaviorParams {
  // Lista real do usuário (GET /evaluations/mine) — a página só filtra/ordena em cima dela.
  evaluations: BaseEvaluationItem[];
  isRefreshing: boolean;
  onRefresh: () => void;
}

export function useMyEvaluationsBehavior({
  evaluations,
  isRefreshing,
  onRefresh,
}: UseMyEvaluationsBehaviorParams) {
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
