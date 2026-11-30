// shared/lib/form-flow/formFlowTrail.ts
// O "porquê" da lógica condicional, só para a prévia do builder: quais seções o caminho atual pulou (e qual regra
// causou o salto) e quais perguntas estão ocultas. Não decide nada — o caminho vem de `resolveFormFlow`; aqui só se
// reavalia qual regra de cada seção percorrida disparou. Por isso não existe cópia no backend.

import type { FormSection, SectionAction } from "@/features/form/types/form.types";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import {
  evaluateConditionGroup,
  getDefaultSectionAction,
  normalizeVisibilityRule,
  resolveFormFlow,
  type AnswersByQuestionId,
} from "./formFlow";

export interface FlowJumpCause {
  fromSectionNumber: number;
  // null = ação padrão da seção ("Após a seção X"), não uma regra por resposta.
  ruleNumber: number | null;
  action: "goto" | "submit";
}

export interface SkippedSection {
  id: string;
  number: number;
  title: string;
  cause: FlowJumpCause | null;
}

export interface HiddenQuestion {
  id: string;
  label: string;
  sectionNumber: number;
}

export interface FormFlowTrail {
  // O formulário tem alguma regra (visibilidade ou fluxo)? Sem regra a prévia não mostra nada.
  hasLogic: boolean;
  skippedSections: SkippedSection[];
  hiddenQuestions: HiddenQuestion[];
}

const matchedAction = (
  section: FormSection,
  answers: AnswersByQuestionId,
  activeQuestionIds: ReadonlySet<string>,
): { action: SectionAction; ruleNumber: number | null } => {
  const rules = section.flow?.rules ?? [];
  // Mesma ordem do motor: a primeira regra verdadeira vence. As origens são perguntas anteriores, então o conjunto
  // final de perguntas ativas dá o mesmo resultado que durante o percurso.
  const index = rules.findIndex(
    (rule) => rule.when?.conditions?.length && evaluateConditionGroup(rule.when, answers, activeQuestionIds),
  );
  return index >= 0
    ? { action: rules[index].then, ruleNumber: index + 1 }
    : { action: getDefaultSectionAction(section), ruleNumber: null };
};

export function explainFormFlow(sections: FormSection[], answers: AnswersByQuestionId): FormFlowTrail {
  const hasLogic = sections.some(
    (section) =>
      (section.flow?.rules?.length ?? 0) > 0 ||
      getDefaultSectionAction(section).type !== "continue" ||
      section.content.some((c) => isFormQuestion(c) && normalizeVisibilityRule(c.conditional?.visibleIf)),
  );
  if (!hasLogic) return { hasLogic, skippedSections: [], hiddenQuestions: [] };

  const { reachableSectionIds, activeQuestionIds } = resolveFormFlow(sections, answers);
  const skippedSections: SkippedSection[] = [];
  const hiddenQuestions: HiddenQuestion[] = [];
  // Salto mais recente: toda seção não percorrida foi pulada pela última seção percorrida antes dela.
  let lastJump: FlowJumpCause | null = null;

  sections.forEach((section, index) => {
    const number = index + 1;

    if (!reachableSectionIds.has(section.id)) {
      skippedSections.push({ id: section.id, number, title: section.title ?? "", cause: lastJump });
      return;
    }

    for (const content of section.content) {
      if (isFormQuestion(content) && !activeQuestionIds.has(content.id)) {
        hiddenQuestions.push({
          id: content.id,
          label: content.question || "Pergunta sem título",
          sectionNumber: number,
        });
      }
    }

    const { action, ruleNumber } = matchedAction(section, answers, activeQuestionIds);
    lastJump =
      action.type === "continue"
        ? null
        : { fromSectionNumber: number, ruleNumber, action: action.type };
  });

  return { hasLogic, skippedSections, hiddenQuestions };
}
