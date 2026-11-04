import type { ConditionGroup } from "@/features/form/types/form-question-config.types";
import type { LogicSourceQuestion } from "@/features/form-builder/helpers/question/conditionalLogic.helpers";

export interface ConditionGroupEditorProps {
  group: ConditionGroup;
  sources: LogicSourceQuestion[];
  onChange: (group: ConditionGroup) => void;
  themeColor?: string;
  // Texto antes do "todas/qualquer" quando há mais de uma condição.
  matchPrefix?: string;
}
