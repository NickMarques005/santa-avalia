import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventEvaluationFlagFilterValue } from "../types/event-evaluation.types";

export const evaluationFlagFilterOptions: SelectDropdownOption<EventEvaluationFlagFilterValue>[] = [
  { label: "Toda situação", value: "all" },
  { label: "Descartadas da consolidação", value: "discarded" },
  { label: "Respostas bloqueadas", value: "locked" },
  { label: "Respondidas com atraso", value: "late" },
];
