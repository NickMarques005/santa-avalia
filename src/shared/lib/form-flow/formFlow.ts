// shared/lib/form-flow/formFlow.ts
// Lógica condicional do formulário: dado o formulário e as respostas, quais
// seções o avaliador percorre e quais questões ele vê. É a fonte única do que
// "conta" numa avaliação — obrigatórias, validação e nota só olham as questões
// ativas (seção percorrida E questão visível).
// Cópia do backend (`evaluations/utils/formFlow.helper.ts`); manter os dois
// em sincronia — o servidor é quem decide no envio.

import {
  ConditionGroup,
  FormCondition,
  VisibilityRule,
} from "@/features/form/types/form-question-config.types";
import {
  FormSection,
  SectionAction,
} from "@/features/form/types/form.types";
import { FormContent, isFormQuestion } from "@/features/form/types/form-content.types";
import {
  isEmptyAnswer,
  toOptionId,
} from "@/shared/lib/validation/question-answer-validation";

export interface FormFlowResult {
  // Seções percorridas, na ordem do fluxo.
  reachableSectionIds: Set<string>;
  // Questões vistas pelo avaliador (seção percorrida e regra de visibilidade satisfeita).
  activeQuestionIds: Set<string>;
}

export type AnswersByQuestionId = ReadonlyMap<string, unknown>;

export const toAnswersByQuestionId = (
  responses: Record<string, unknown>,
): Map<string, unknown> => new Map(Object.entries(responses));

// Array legado vira `{ match: "all" }`; regra vazia/ausente não restringe nada.
export const normalizeVisibilityRule = (
  rule: VisibilityRule | undefined,
): ConditionGroup | undefined => {
  if (!rule) return undefined;
  const group: ConditionGroup = Array.isArray(rule)
    ? { match: "all", conditions: rule }
    : rule;
  return group.conditions?.length ? group : undefined;
};

// Ação do fim da seção quando nenhuma regra decide: `flow.default`, senão o `endAction` legado.
export const getDefaultSectionAction = (section: FormSection): SectionAction =>
  section.flow?.default ??
  (section.endAction === "submit" ? { type: "submit" } : { type: "continue" });

const sortedContent = (section: FormSection): FormContent[] =>
  [...section.content].sort((a, b) => a.order - b.order);

const normalizeAnswer = (value: unknown): unknown =>
  Array.isArray(value) ? value.map(toOptionId) : toOptionId(value);

const sameValue = (a: unknown, b: unknown): boolean =>
  String(a).toLowerCase() === String(b).toLowerCase();

const toNumber = (value: unknown): number | null => {
  if (
    typeof value === "boolean" ||
    value === "" ||
    value === null ||
    value === undefined
  ) {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

const isEqual = (answer: unknown, expected: unknown): boolean => {
  if (Array.isArray(answer)) {
    return answer.length === 1 && sameValue(answer[0], expected);
  }
  const left = toNumber(answer);
  const right = toNumber(expected);
  return left !== null && right !== null
    ? left === right
    : sameValue(answer, expected);
};

const isContained = (answer: unknown, expected: unknown): boolean => {
  if (Array.isArray(answer)) return answer.some((item) => sameValue(item, expected));
  if (typeof answer === "string") {
    return answer.toLowerCase().includes(String(expected).toLowerCase());
  }
  return false;
};

const compareNumbers = (
  answer: unknown,
  expected: unknown,
  test: (a: number, b: number) => boolean,
): boolean => {
  const left = toNumber(answer);
  const right = toNumber(expected);
  return left !== null && right !== null && test(left, right);
};

// `sourceActive` = a questão de origem foi vista. Origem oculta/não percorrida
// satisfaz só `is_empty` — o resto é falso (cadeia transitiva: quem depende de
// uma questão oculta também fica oculto).
export const evaluateCondition = (
  condition: FormCondition,
  answer: unknown,
  sourceActive: boolean,
): boolean => {
  if (condition.operator === "is_empty") return !sourceActive || isEmptyAnswer(answer);
  if (!sourceActive) return false;
  if (condition.operator === "is_answered") return !isEmptyAnswer(answer);

  const normalized = normalizeAnswer(answer);
  const expected = condition.value;
  switch (condition.operator) {
    case "equals":
      return isEqual(normalized, expected);
    case "not_equals":
      return !isEqual(normalized, expected);
    case "contains":
      return isContained(normalized, expected);
    case "not_contains":
      return !isContained(normalized, expected);
    case "gt":
      return compareNumbers(normalized, expected, (a, b) => a > b);
    case "gte":
      return compareNumbers(normalized, expected, (a, b) => a >= b);
    case "lt":
      return compareNumbers(normalized, expected, (a, b) => a < b);
    case "lte":
      return compareNumbers(normalized, expected, (a, b) => a <= b);
    default:
      return false;
  }
};

export const evaluateConditionGroup = (
  group: ConditionGroup,
  answers: AnswersByQuestionId,
  activeQuestionIds: ReadonlySet<string>,
): boolean => {
  const test = (c: FormCondition) =>
    evaluateCondition(c, answers.get(c.questionId), activeQuestionIds.has(c.questionId));
  return group.match === "any"
    ? group.conditions.some(test)
    : group.conditions.every(test);
};

const resolveSectionAction = (
  section: FormSection,
  answers: AnswersByQuestionId,
  activeQuestionIds: ReadonlySet<string>,
): SectionAction => {
  for (const rule of section.flow?.rules ?? []) {
    if (
      rule.when?.conditions?.length &&
      evaluateConditionGroup(rule.when, answers, activeQuestionIds)
    ) {
      return rule.then;
    }
  }
  return getDefaultSectionAction(section);
};

export function resolveFormFlow(
  sections: FormSection[],
  answers: AnswersByQuestionId,
): FormFlowResult {
  const reachableSectionIds = new Set<string>();
  const activeQuestionIds = new Set<string>();

  let index = 0;
  while (index >= 0 && index < sections.length) {
    const section = sections[index];
    reachableSectionIds.add(section.id);

    // Em ordem: a origem de uma condição só pode ser uma questão já avaliada
    // (anterior), então não há ciclo.
    for (const content of sortedContent(section)) {
      if (!isFormQuestion(content)) continue;
      const rule = normalizeVisibilityRule(content.conditional?.visibleIf);
      if (!rule || evaluateConditionGroup(rule, answers, activeQuestionIds)) {
        activeQuestionIds.add(content.id);
      }
    }

    const action = resolveSectionAction(section, answers, activeQuestionIds);
    if (action.type === "submit") break;
    if (action.type === "goto") {
      const target = sections.findIndex((s) => s.id === action.sectionId);
      // Só para frente: alvo inexistente ou anterior (laço) cai no comportamento de continuar.
      index = target > index ? target : index + 1;
    } else {
      index += 1;
    }
  }

  return { reachableSectionIds, activeQuestionIds };
}

// Perguntas que participam da lógica condicional: as que têm regra de visibilidade e as usadas como origem (em
// perguntas ou em regras de fluxo). Embaralhar uma delas poderia pôr a dependente acima da origem.
export function collectLogicQuestionIds(sections: FormSection[]): Set<string> {
  const ids = new Set<string>();
  const addSources = (group: ConditionGroup | undefined) =>
    group?.conditions.forEach((condition) => ids.add(condition.questionId));

  for (const section of sections) {
    for (const content of section.content) {
      if (!isFormQuestion(content)) continue;
      const group = normalizeVisibilityRule(content.conditional?.visibleIf);
      if (!group) continue;
      ids.add(content.id);
      addSources(group);
    }
    section.flow?.rules?.forEach((rule) => addSources(rule.when));
  }
  return ids;
}

// O que o respondente vê: só as seções percorridas e, nelas, só as perguntas visíveis (blocos de texto/imagem/vídeo
// ficam). Seção que perde todo o conteúdo some. Alimenta renderização, numeração, paginação, progresso e validação.
export function buildActiveSections(
  sections: FormSection[],
  flow: FormFlowResult,
): FormSection[] {
  return sections
    .filter((section) => flow.reachableSectionIds.has(section.id))
    .map((section) => ({
      ...section,
      content: section.content.filter(
        (content) => !isFormQuestion(content) || flow.activeQuestionIds.has(content.id),
      ),
    }))
    .filter((section) => section.content.length > 0);
}
