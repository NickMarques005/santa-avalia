// shared/lib/form-flow/pruneDanglingLogic.ts
// Limpa a lógica condicional que ficou "solta" depois de apagar uma pergunta, uma seção ou uma opção:
// - condição cuja pergunta de origem não existe mais, cujo operador não serve mais ao tipo da origem (tipo trocado) ou
//   cuja opção escolhida não existe mais é removida;
// - regra do fluxo que ficou sem condição é removida; "ir para a seção" de uma seção apagada vira "continuar".
// Devolve o MESMO array (e os mesmos objetos) quando não há nada a limpar. Condição ainda em edição (sem valor) é mantida.

import {
  ConditionGroup,
  FormCondition,
  FormQuestionType,
} from "@/features/form/types/form-question-config.types";
import { FormSection, SectionAction, SectionFlow } from "@/features/form/types/form.types";
import { FormContent, FormQuestion, isFormQuestion } from "@/features/form/types/form-content.types";
import { normalizeVisibilityRule } from "./formFlow";
import { isOperatorAllowedFor } from "./formFlowIssues";

const OTHER_OPTION_ID = "__other__";
const CHOICE_TYPES: FormQuestionType[] = ["multiple_choice", "dropdown", "checkboxes"];

const isValueStillValid = (condition: FormCondition, source: FormQuestion): boolean => {
  const value = condition.value;
  if (!CHOICE_TYPES.includes(source.questionType) || value === undefined || value === "") return true;
  const ids = (source.options ?? []).map((option) => option.id);
  if (source.optionsConfig?.allowOther) ids.push(OTHER_OPTION_ID);
  return ids.includes(String(value));
};

export function pruneDanglingLogic(sections: FormSection[]): FormSection[] {
  const questions = new Map<string, FormQuestion>();
  for (const section of sections) {
    for (const content of section.content) if (isFormQuestion(content)) questions.set(content.id, content);
  }
  const sectionIds = new Set(sections.map((section) => section.id));

  const isConditionValid = (condition: FormCondition): boolean => {
    const source = questions.get(condition.questionId);
    return !!source && isOperatorAllowedFor(source.questionType, condition.operator) && isValueStillValid(condition, source);
  };

  // `undefined` = o grupo ficou sem condições.
  const pruneGroup = (group: ConditionGroup): ConditionGroup | undefined => {
    const conditions = group.conditions.filter(isConditionValid);
    if (conditions.length === group.conditions.length) return group;
    return conditions.length > 0 ? { ...group, conditions } : undefined;
  };

  const pruneAction = (action: SectionAction): SectionAction =>
    action.type === "goto" && !sectionIds.has(action.sectionId) ? { type: "continue" } : action;

  const pruneFlow = (flow: SectionFlow): SectionFlow => {
    const rules = flow.rules ?? [];
    const keptRules = rules.flatMap((rule) => {
      const when = pruneGroup(rule.when);
      if (!when) return [];
      const then = pruneAction(rule.then);
      return when === rule.when && then === rule.then ? [rule] : [{ when, then }];
    });
    const defaultAction = pruneAction(flow.default);
    const unchanged =
      defaultAction === flow.default &&
      keptRules.length === rules.length &&
      keptRules.every((rule, index) => rule === rules[index]);
    if (unchanged) return flow;
    return { default: defaultAction, ...(keptRules.length > 0 ? { rules: keptRules } : {}) };
  };

  const pruneContent = (content: FormContent): FormContent => {
    if (!isFormQuestion(content)) return content;
    const group = normalizeVisibilityRule(content.conditional?.visibleIf);
    if (!group) return content;
    const pruned = pruneGroup(group);
    if (pruned === group) return content;
    return { ...content, conditional: pruned ? { ...content.conditional, visibleIf: pruned } : undefined };
  };

  let changed = false;
  const result = sections.map((section) => {
    const content = section.content.map(pruneContent);
    const contentChanged = content.some((item, index) => item !== section.content[index]);
    const flow = section.flow ? pruneFlow(section.flow) : undefined;
    if (!contentChanged && flow === section.flow) return section;
    changed = true;
    return { ...section, ...(contentChanged ? { content } : {}), ...(flow !== section.flow ? { flow } : {}) };
  });

  return changed ? result : sections;
}
