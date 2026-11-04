import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { evaluationSortValues } from "../constants/evaluationSorter.options";
import {
  EventEvaluationFlagFilterValue,
  EventEvaluationSortValue,
  EventEvaluationStatusFilterValue,
  EventEvaluationViewType,
} from "../types/event-evaluation.types";

// Só o ESTADO dos controles — a lista de gestão é carregada inteira (useGetEventEvaluations) e filtrada/ordenada/paginada
// no cliente por useEventEvaluationList.
export function useEventEvaluationControls() {
  const searchControls = useSearchInput({ debounceMs: 200 });

  const statusFilterControls = useFilter<EventEvaluationStatusFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const flagFilterControls = useFilter<EventEvaluationFlagFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const projectFilterControls = useFilter<string>({ allowUndefined: false, initialValue: "all" });

  const evaluatorFilterControls = useFilter<string>({ allowUndefined: false, initialValue: "all" });

  const sorterControls = useSorter<EventEvaluationSortValue>({
    allowUndefined: false,
    initialValue: "recent",
    // Sem allowedValues o useSorter valida contra o mapa global e rejeita estes valores.
    allowedValues: evaluationSortValues,
  });

  const viewToggleControls = useViewToggle<EventEvaluationViewType>({ initialValue: "grid" });

  const isFilterActive =
    !!searchControls.debouncedSearch ||
    statusFilterControls.selected !== "all" ||
    flagFilterControls.selected !== "all" ||
    projectFilterControls.selected !== "all" ||
    evaluatorFilterControls.selected !== "all";

  return {
    searchControls,
    statusFilterControls,
    flagFilterControls,
    projectFilterControls,
    evaluatorFilterControls,
    sorterControls,
    viewToggleControls,
    isFilterActive,
  };
}
