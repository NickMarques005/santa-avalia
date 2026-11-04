import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";
import type {
  EventEvaluationFlagFilterValue,
  EventEvaluationSortValue,
  EventEvaluationStatusFilterValue,
} from "../types/event-evaluation.types";

export interface EvaluationListFilters {
  search: string;
  status: EventEvaluationStatusFilterValue;
  flag: EventEvaluationFlagFilterValue;
  projectId: string;
  evaluatorId: string;
}

const collator = new Intl.Collator("pt-BR", { sensitivity: "base" });

const matchesFlag = (evaluation: BaseEvaluationItem, flag: EventEvaluationFlagFilterValue) => {
  if (flag === "discarded") return !!evaluation.discarded;
  if (flag === "locked") return !!evaluation.lockedAt;
  if (flag === "late") return !!evaluation.startedLate;
  return true;
};

export function filterEvaluations(evaluations: BaseEvaluationItem[], filters: EvaluationListFilters) {
  const query = filters.search.trim().toLowerCase();
  return evaluations.filter((evaluation) => {
    if (filters.status !== "all" && evaluation.status !== filters.status) return false;
    if (filters.projectId !== "all" && evaluation.projectId !== filters.projectId) return false;
    if (filters.evaluatorId !== "all" && evaluation.evaluator.id !== filters.evaluatorId) return false;
    if (!matchesFlag(evaluation, filters.flag)) return false;
    if (!query) return true;
    return (
      evaluation.title.toLowerCase().includes(query) ||
      evaluation.projectName.toLowerCase().includes(query) ||
      evaluation.evaluator.name.toLowerCase().includes(query)
    );
  });
}

const byTime = (evaluation: BaseEvaluationItem) => new Date(evaluation.updatedAt).getTime() || 0;

// Sem nota (formulário sem nota ou ainda não enviada) sempre no fim, qualquer que seja o sentido.
const compareGrade = (a: BaseEvaluationItem, b: BaseEvaluationItem, direction: 1 | -1) => {
  const aHas = hasFinalGrade(a.finalGrade);
  const bHas = hasFinalGrade(b.finalGrade);
  if (aHas && bHas) return direction * ((a.finalGrade as number) - (b.finalGrade as number));
  if (aHas) return -1;
  if (bHas) return 1;
  return 0;
};

export function sortEvaluations(evaluations: BaseEvaluationItem[], sort: EventEvaluationSortValue) {
  const sorted = [...evaluations];
  switch (sort) {
    case "oldest":
      return sorted.sort((a, b) => byTime(a) - byTime(b));
    case "gradeDesc":
      return sorted.sort((a, b) => compareGrade(a, b, -1) || byTime(b) - byTime(a));
    case "gradeAsc":
      return sorted.sort((a, b) => compareGrade(a, b, 1) || byTime(b) - byTime(a));
    case "projectAsc":
      return sorted.sort((a, b) => collator.compare(a.projectName, b.projectName) || byTime(b) - byTime(a));
    case "evaluatorAsc":
      return sorted.sort((a, b) => collator.compare(a.evaluator.name, b.evaluator.name) || byTime(b) - byTime(a));
    case "recent":
    default:
      return sorted.sort((a, b) => byTime(b) - byTime(a));
  }
}

// Opções dos filtros de projeto/avaliador a partir da lista carregada — só aparece o que de fato tem avaliação.
export function buildFilterOptions(
  evaluations: BaseEvaluationItem[],
  pick: (evaluation: BaseEvaluationItem) => { value: string; label: string },
  allLabel: string,
) {
  const unique = new Map<string, string>();
  evaluations.forEach((evaluation) => {
    const { value, label } = pick(evaluation);
    if (value && !unique.has(value)) unique.set(value, label);
  });
  const options = Array.from(unique, ([value, label]) => ({ value, label })).sort((a, b) =>
    collator.compare(a.label, b.label),
  );
  return [{ value: "all", label: allLabel }, ...options];
}
