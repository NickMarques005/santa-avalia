import type { ConditionGroup } from "@/features/form/types/form-question-config.types";
import type { LogicSourceQuestion } from "@/features/form-builder/helpers/question/conditionalLogic.helpers";

export interface ConditionGroupEditorProps {
  group: ConditionGroup;
  sources: LogicSourceQuestion[];
  onChange: (group: ConditionGroup) => void;
  themeColor?: string;
  // Texto na frente da primeira condição (ex.: "Se"); as seguintes mostram o conector E/OU.
  leadLabel?: string;
  // A única condição não tem botão de remover — quem chama remove o bloco inteiro (ex.: a regra do fluxo).
  keepLastCondition?: boolean;
}
