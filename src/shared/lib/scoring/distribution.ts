// shared/lib/scoring/distribution.ts
// DISTRIBUIÇÃO IGUAL DE PESOS

import { isFormQuestion } from "@/features/form/types/form-content.types";
import { FormSection } from "@/features/form/types/form.types";
import { calculateQuestionMaxPoints, calculateSectionMaxPoints } from "./calculations";
import { DEFAULT_SECTION_WEIGHT } from "@/features/form/types/form-scoring.types";
import { applyQuestionMaxPoints } from "./rescale";
import { omitObject } from "@/shared/utils/object/omit";
import { allocateProportionally } from "./allocation";

/**
 * Distribui pesos igualmente entre N itens
 */
export function distributeWeightsEqually(itemCount: number): number[] {
  if (itemCount <= 0) return [];
  if (itemCount === 1) return [100];

  const basePercentage = Math.floor((100 / itemCount) * 100) / 100;
  const weights = Array(itemCount).fill(basePercentage);

  // Ajusta o último item para garantir soma de 100%
  const currentSum = basePercentage * itemCount;
  const difference = Math.round((100 - currentSum) * 100) / 100;
  weights[weights.length - 1] =
    Math.round((basePercentage + difference) * 100) / 100;

  return weights;
}

/**
 * Normaliza pesos para somarem exatamente 100%
 * Preserva as proporções relativas entre os itens
 * @param weights - Array de pesos atuais
 * @returns Array normalizado que soma 100%
 */
export function normalizeWeights(weights: number[]): number[] {
  if (weights.length === 0) return [];

  const sum = weights.reduce((acc, w) => acc + w, 0);

  // Se já soma 100%, retorna como está
  if (Math.abs(sum - 100) < 0.01) return weights;

  // Se soma é zero, distribui igualmente
  if (sum === 0) return distributeWeightsEqually(weights.length);

  // Normaliza proporcionalmente (inteiros quando possível, soma exata)
  return allocateProportionally(100, weights);
}

/**
 * Distribui pesos igualmente apenas entre seções que têm peso ativo
 * @param sections - Seções do formulário
 * @returns Seções atualizadas com pesos distribuídos
 */
export function distributeEnabledSectionWeights(
  sections: FormSection[],
): FormSection[] {
  const enabledSections = sections.filter((s) => s.weight?.enabled);

  if (enabledSections.length === 0) return sections;

  const equalWeights = distributeWeightsEqually(enabledSections.length);
  let weightIndex = 0;

  return sections.map((section) => {
    if (!section.weight?.enabled) return section;

    return {
      ...section,
      weight: {
        ...omitObject(section.weight, "manuallySetAt"),
        percentage: equalWeights[weightIndex++],
      },
    };
  });
}

/**
 * Distribui pesos igualmente entre questões de uma seção.
 * Reseta os percentuais para uma divisão igual — usar apenas quando o
 * usuário pede explicitamente essa redistribuição (botão "Distribuir
 * igualmente"), nunca como efeito colateral de uma mudança de peso da seção.
 * @param section - Seção com questões
 * @param formMaxScore - Nota máxima do formulário (para recalcular maxPoints)
 * @returns Seção atualizada com pesos das questões distribuídos
 */
export function distributeSectionQuestionWeights(
  section: FormSection,
  formMaxScore: number,
): FormSection {
  const questions = section.content.filter(isFormQuestion);
  const enabledQuestions = questions.filter((q) => q.weight?.enabled);

  if (enabledQuestions.length === 0) return section;

  const sectionPercentage = section.weight?.percentage ?? 0;
  const equalWeights = distributeWeightsEqually(enabledQuestions.length);
  let weightIndex = 0;

  const updatedContent = section.content.map((item) => {
    if (!isFormQuestion(item) || !item.weight?.enabled) return item;

    const newPercentage = equalWeights[weightIndex++];
    const newMaxPoints = calculateQuestionMaxPoints(
      newPercentage,
      sectionPercentage,
      formMaxScore,
    );

    return applyQuestionMaxPoints(
      {
        ...item,
        weight: {
          ...omitObject(item.weight, "manuallySetAt"),
          percentage: newPercentage,
        },
      },
      newMaxPoints,
    );
  });

  return {
    ...section,
    content: updatedContent,
  };
}

/**
 * Recalcula o `maxPoints` das questões de uma seção PRESERVANDO os
 * percentuais já configurados — usar quando apenas o peso/nota da seção
 * mudou (ou a nota máxima do formulário), sem alterar quantas questões
 * estão pontuáveis nem a proporção entre elas.
 * @param section - Seção com questões (já com o weight.percentage atualizado)
 * @param formMaxScore - Nota máxima do formulário
 * @returns Seção com maxPoints das questões recalculados e dependentes reescalados
 */
export function recalculateSectionQuestionsMaxPoints(
  section: FormSection,
  formMaxScore: number,
): FormSection {
  const sectionPercentage = section.weight?.percentage ?? 0;

  const updatedContent = section.content.map((item) => {
    if (!isFormQuestion(item) || !item.weight?.enabled) return item;

    const newMaxPoints = calculateQuestionMaxPoints(
      item.weight.percentage,
      sectionPercentage,
      formMaxScore,
    );

    return applyQuestionMaxPoints(item, newMaxPoints);
  });

  return {
    ...section,
    content: updatedContent,
  };
}
// ─── reequilíbrio depois de mudança na estrutura ──────────────────────────────────────────────────────────────────

const SUM_TOLERANCE = 0.01;

/**
 * Percentuais (somando 100) de um grupo de pesos ativos. Quem já estava mantém a proporção entre si; quem CHEGOU
 * (pergunta movida/colada/duplicada, seção nova) recebe a parte igual (100/n). Sem chegada e já somando 100 ⇒ nada muda.
 */
function rebalancePercentages(items: { id: string; percentage: number; arriving: boolean }[]): Map<string, number> {
  const result = new Map<string, number>();
  if (items.length === 0) return result;

  const arriving = items.filter((item) => item.arriving);
  const staying = items.filter((item) => !item.arriving);
  const stayingSum = staying.reduce((sum, item) => sum + item.percentage, 0);

  if (arriving.length === 0 && Math.abs(stayingSum - 100) <= SUM_TOLERANCE) {
    items.forEach((item) => result.set(item.id, item.percentage));
    return result;
  }
  // Todos novos no grupo (ex.: seção colada/duplicada): preserva a proporção que eles já traziam.
  if (staying.length === 0) {
    normalizeWeights(items.map((item) => item.percentage)).forEach((value, index) => result.set(items[index].id, value));
    return result;
  }

  const arrivingTotal = (arriving.length * 100) / items.length;
  allocateProportionally(100 - arrivingTotal, staying.map((item) => item.percentage)).forEach((value, index) =>
    result.set(staying[index].id, value),
  );
  allocateProportionally(arrivingTotal, arriving.map(() => 1)).forEach((value, index) => result.set(arriving[index].id, value));
  return result;
}

const scoredQuestionIds = (section: FormSection | undefined) =>
  new Set((section?.content ?? []).filter(isFormQuestion).filter((q) => q.weight?.enabled).map((q) => q.id));

/**
 * Mantém a pontuação fechando depois de qualquer mudança de ESTRUTURA (mover/colar/duplicar/remover pergunta ou seção,
 * trocar tipo): perguntas pontuadas de cada seção somam 100% (= pontos da seção) e seções com peso somam 100% (= nota
 * máxima). Regras:
 *  - seção que passou a ter pergunta pontuada ganha peso; seção que PERDEU a última pergunta pontuada perde o peso
 *    (seção com peso ligado e ainda sem perguntas — montagem em andamento — não é tocada);
 *  - quem sai libera a parte proporcionalmente para quem fica; quem chega recebe a parte igual;
 *  - percentual que mudou perde a trava manual; `maxPoints` é recalculado (e opções/grade/rubrica reescaladas).
 * Devolve a MESMA referência quando nada muda (o chamador evita escrita e sync à toa).
 */
export function reconcileScoringAfterStructureChange(
  before: FormSection[],
  after: FormSection[],
  formMaxScore: number,
): FormSection[] {
  const beforeById = new Map(before.map((section) => [section.id, section]));
  const arrivingSections = new Set<string>();

  const withSectionToggles = after.map((section) => {
    const previous = beforeById.get(section.id);
    const hasScored = scoredQuestionIds(section).size > 0;
    if (hasScored && !section.weight?.enabled) {
      arrivingSections.add(section.id);
      return { ...section, weight: { enabled: true, percentage: 0, maxPoints: 0 } };
    }
    if (!hasScored && section.weight?.enabled && previous && scoredQuestionIds(previous).size > 0) {
      return { ...section, weight: { ...DEFAULT_SECTION_WEIGHT } };
    }
    if (section.weight?.enabled && !previous?.weight?.enabled) arrivingSections.add(section.id);
    return section;
  });

  const sectionShares = rebalancePercentages(
    withSectionToggles
      .filter((section) => section.weight?.enabled)
      .map((section) => ({ id: section.id, percentage: section.weight!.percentage, arriving: arrivingSections.has(section.id) })),
  );

  let changed = withSectionToggles.some((section, index) => section !== after[index]);

  const result = withSectionToggles.map((section) => {
    if (!section.weight?.enabled) return section;

    const sectionPercentage = sectionShares.get(section.id) ?? 0;
    const previousScored = scoredQuestionIds(beforeById.get(section.id));
    const questionShares = rebalancePercentages(
      section.content
        .filter(isFormQuestion)
        .filter((q) => q.weight?.enabled)
        .map((q) => ({ id: q.id, percentage: q.weight!.percentage, arriving: !previousScored.has(q.id) })),
    );

    let sectionChanged = false;
    const content = section.content.map((item) => {
      if (!isFormQuestion(item) || !item.weight?.enabled) return item;
      const percentage = questionShares.get(item.id) ?? 0;
      const maxPoints = calculateQuestionMaxPoints(percentage, sectionPercentage, formMaxScore);
      if (percentage === item.weight.percentage && maxPoints === item.weight.maxPoints) return item;
      sectionChanged = true;
      const weight = percentage === item.weight.percentage ? item.weight : { ...omitObject(item.weight, "manuallySetAt"), percentage };
      return applyQuestionMaxPoints({ ...item, weight }, maxPoints);
    });

    const sectionMaxPoints = calculateSectionMaxPoints(sectionPercentage, formMaxScore);
    const weightChanged = sectionPercentage !== section.weight.percentage || sectionMaxPoints !== section.weight.maxPoints;
    if (!sectionChanged && !weightChanged) return section;

    changed = true;
    return {
      ...section,
      content,
      weight: weightChanged
        ? {
            ...(sectionPercentage === section.weight.percentage ? section.weight : omitObject(section.weight, "manuallySetAt")),
            percentage: sectionPercentage,
            maxPoints: sectionMaxPoints,
          }
        : section.weight,
    };
  });

  return changed ? result : after;
}
