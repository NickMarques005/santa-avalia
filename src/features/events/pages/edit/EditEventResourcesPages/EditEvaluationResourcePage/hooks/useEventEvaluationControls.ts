import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { ONLY_MINE_EVALUATIONS_PARAM as ONLY_MINE_PARAM } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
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
  // ?minhas=1 (atalho vindo da tela da avaliação): só as avaliações do usuário. A URL é a fonte de verdade — sem
  // dropdown, só a pill com "x".
  const [searchParams, setSearchParams] = useSearchParams();
  const onlyMine = searchParams.get(ONLY_MINE_PARAM) === "1";
  const clearOnlyMine = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete(ONLY_MINE_PARAM);
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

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
    onlyMine ||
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
    onlyMine,
    clearOnlyMine,
  };
}
