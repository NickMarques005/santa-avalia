import { useMemo } from "react";
import type { GridPaginationModel } from "@mui/x-data-grid";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import {
  buildFilterOptions,
  filterEvaluations,
  sortEvaluations,
} from "../helpers/filterAndSortEvaluations.helper";
import type {
  EventEvaluationFlagFilterValue,
  EventEvaluationSortValue,
  EventEvaluationStatusFilterValue,
} from "../types/event-evaluation.types";

interface UseEventEvaluationListParams {
  evaluations: BaseEvaluationItem[];
  search: string;
  status: EventEvaluationStatusFilterValue;
  flag: EventEvaluationFlagFilterValue;
  projectId: string;
  evaluatorId: string;
  sort: EventEvaluationSortValue;
  paginationModel: GridPaginationModel;
}

// A listagem de gestão chega inteira do servidor (useGetEventEvaluations, até o teto de páginas) com os nomes já
// resolvidos — então busca, filtros, ordenação e a página atual são calculados aqui, no cliente.
export function useEventEvaluationList({
  evaluations,
  search,
  status,
  flag,
  projectId,
  evaluatorId,
  sort,
  paginationModel,
}: UseEventEvaluationListParams) {
  const filtered = useMemo(
    () => sortEvaluations(filterEvaluations(evaluations, { search, status, flag, projectId, evaluatorId }), sort),
    [evaluations, search, status, flag, projectId, evaluatorId, sort],
  );

  const items = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return filtered.slice(start, start + paginationModel.pageSize);
  }, [filtered, paginationModel]);

  const projectOptions = useMemo(
    () =>
      buildFilterOptions(
        evaluations,
        (evaluation) => ({ value: evaluation.projectId, label: evaluation.projectName }),
        "Todos os projetos",
      ),
    [evaluations],
  );

  const evaluatorOptions = useMemo(
    () =>
      buildFilterOptions(
        evaluations,
        (evaluation) => ({ value: evaluation.evaluator.id, label: evaluation.evaluator.name }),
        "Todos os avaliadores",
      ),
    [evaluations],
  );

  return { filtered, items, total: filtered.length, projectOptions, evaluatorOptions };
}
