import { nanoid } from "nanoid";
import type { FormSection, SectionAction } from "@/features/form/types/form.types";
import type { VisibilityRule } from "@/features/form/types/form-question-config.types";
import { isFormQuestion } from "@/features/form/types/form-content.types";

// Troca as perguntas de origem das condições pelos ids novos; o que não está no mapa fica como está.
export const remapVisibilityRule = (rule: VisibilityRule, questionIds: Map<string, string>): VisibilityRule => {
  const remap = <T extends { questionId: string }>(condition: T): T => ({
    ...condition,
    questionId: questionIds.get(condition.questionId) ?? condition.questionId,
  });
  return Array.isArray(rule) ? rule.map(remap) : { ...rule, conditions: rule.conditions.map(remap) };
};

// Copia seções vindas de fora (template, Google Form) com ids novos, para não colidir com o form atual nem
// entre duas aplicações da mesma origem. As referências internas acompanham a troca: condições apontam para a
// pergunta nova e "ir para a seção" aponta para a seção nova. O que apontar para fora do bloco fica como está e
// o pruneDanglingLogic do store limpa depois.
export const cloneSectionsWithFreshIds = (sections: FormSection[]): FormSection[] => {
  const sectionIds = new Map(sections.map((section) => [section.id, nanoid()]));
  const contentIds = new Map(
    sections.flatMap((section) => section.content.map((content) => [content.id, nanoid()] as const)),
  );

  const remapRule = (rule: VisibilityRule) => remapVisibilityRule(rule, contentIds);

  const remapAction = (action: SectionAction): SectionAction =>
    action.type === "goto" ? { ...action, sectionId: sectionIds.get(action.sectionId) ?? action.sectionId } : action;

  return sections.map((section) => ({
    ...section,
    id: sectionIds.get(section.id)!,
    flow: section.flow && {
      default: remapAction(section.flow.default),
      rules: section.flow.rules?.map((rule) => ({ when: remapRule(rule.when) as typeof rule.when, then: remapAction(rule.then) })),
    },
    content: section.content.map((content) => {
      const id = contentIds.get(content.id)!;
      const visibleIf = isFormQuestion(content) ? content.conditional?.visibleIf : undefined;
      return isFormQuestion(content) && visibleIf
        ? { ...content, id, conditional: { ...content.conditional, visibleIf: remapRule(visibleIf) } }
        : { ...content, id };
    }),
  }));
};
