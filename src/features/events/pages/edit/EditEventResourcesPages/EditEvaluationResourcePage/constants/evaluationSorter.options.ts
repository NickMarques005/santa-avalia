import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventEvaluationSortValue } from "../types/event-evaluation.types";

const EVALUATION_SORT_MAP = {
  recent: { label: "Mais recentes", value: "recent" },
  oldest: { label: "Mais antigas", value: "oldest" },
  gradeDesc: { label: "Maior nota", value: "gradeDesc" },
  gradeAsc: { label: "Menor nota", value: "gradeAsc" },
  projectAsc: { label: "Projeto (A-Z)", value: "projectAsc" },
  evaluatorAsc: { label: "Avaliador (A-Z)", value: "evaluatorAsc" },
} as const satisfies Record<EventEvaluationSortValue, SelectDropdownOption<EventEvaluationSortValue>>;

export const evaluationSorterOptions: SelectDropdownOption<EventEvaluationSortValue>[] =
  Object.values(EVALUATION_SORT_MAP);

export const evaluationSortValues = Object.keys(EVALUATION_SORT_MAP) as EventEvaluationSortValue[];
