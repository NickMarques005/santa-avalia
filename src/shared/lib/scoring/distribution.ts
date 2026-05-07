// shared/lib/scoring/distribution.ts
// DISTRIBUIÇÃO IGUAL DE PESOS

import { FormQuestion, isFormQuestion } from "@/shared/types/features/form/form-content.types";
import { FormSection } from "@/shared/types/features/form/form.types";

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

  // Normaliza proporcionalmente
  const normalized = weights.map((w) => (w / sum) * 100);

  // Arredonda para 2 casas decimais
  const rounded = normalized.map((w) => Math.round(w * 100) / 100);

  // Ajusta último item para garantir soma exata de 100%
  const roundedSum = rounded.reduce((acc, w) => acc + w, 0);
  const difference = Math.round((100 - roundedSum) * 100) / 100;
  rounded[rounded.length - 1] =
    Math.round((rounded[rounded.length - 1] + difference) * 100) / 100;

  return rounded;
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
        ...section.weight,
        percentage: equalWeights[weightIndex++],
      },
    };
  });
}

/**
 * Distribui pesos igualmente entre questões de uma seção
 * @param section - Seção com questões
 * @returns Seção atualizada com pesos das questões distribuídos
 */
export function distributeSectionQuestionWeights(
  section: FormSection,
): FormSection {
  const questions = section.content.filter(isFormQuestion);
  const enabledQuestions = questions.filter((q) => q.weight?.enabled);

  if (enabledQuestions.length === 0) return section;

  const equalWeights = distributeWeightsEqually(enabledQuestions.length);
  let weightIndex = 0;

  const updatedContent = section.content.map((item) => {
    if (!isFormQuestion(item) || !item.weight?.enabled) return item;

    return {
      ...item,
      weight: {
        ...item.weight,
        percentage: equalWeights[weightIndex++],
      },
    } as FormQuestion;
  });

  return {
    ...section,
    content: updatedContent,
  };
}