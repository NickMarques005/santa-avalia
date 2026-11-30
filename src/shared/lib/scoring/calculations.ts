// CÁLCULO DE PONTOS

import { isFormQuestion } from "@/shared/types/form/form-content.types";
import { ScoringMode, SectionWeight } from "@/shared/types/form/form-scoring.types";
import { FormSection } from "@/shared/types/form/form.types";
import { applyQuestionMaxPoints } from "./rescale";

/**
 * Pontos máximos de uma questão: peso da questão (0–100) sobre o peso da seção (0–100) sobre a nota máxima.
 * Ex.: (60, 40, 10) → a seção vale 4 pts e a questão, 60% disso = 2,4 pts.
 */
export function calculateQuestionMaxPoints(
  questionPercentage: number,
  sectionPercentage: number,
  formMaxScore: number,
): number {
  // Validação de entrada
  if (questionPercentage < 0 || questionPercentage > 100) {
    console.warn(
      `Invalid question percentage: ${questionPercentage}. Using 0.`,
    );
    questionPercentage = 0;
  }

  if (sectionPercentage < 0 || sectionPercentage > 100) {
    console.warn(`Invalid section percentage: ${sectionPercentage}. Using 0.`);
    sectionPercentage = 0;
  }

  const sectionPoints = (sectionPercentage / 100) * formMaxScore;
  const questionPoints = (questionPercentage / 100) * sectionPoints;

  // Arredonda para 2 casas decimais
  return Math.round(questionPoints * 100) / 100;
}

/** Pontos máximos de uma seção: `sectionPercentage` (0–100) da nota máxima. Ex.: (40, 10) → 4 pts. */
export function calculateSectionMaxPoints(
  sectionPercentage: number,
  formMaxScore: number,
): number {
  if (sectionPercentage < 0 || sectionPercentage > 100) {
    console.warn(`Invalid section percentage: ${sectionPercentage}. Using 0.`);
    sectionPercentage = 0;
  }

  const points = (sectionPercentage / 100) * formMaxScore;
  return Math.round(points * 100) / 100;
}

/** Soma dos pontos de todos os pesos ativos — serve para conferir se a distribuição fecha na nota máxima. */
export function calculateFormTotalPoints(
  sections: FormSection[],
  formMaxScore: number,
): number {
  let totalPoints = 0;

  sections.forEach((section) => {
    if (section.weight?.enabled) {
      const sectionPoints = calculateSectionMaxPoints(
        section.weight.percentage,
        formMaxScore,
      );
      totalPoints += sectionPoints;
    }
  });

  return Math.round(totalPoints * 100) / 100;
}


/** Recalcula o `maxPoints` de um peso de seção para a nota máxima atual. */
export function recalculateSectionWeight(
  sectionWeight: SectionWeight,
  formMaxScore: number,
): SectionWeight {
  return {
    ...sectionWeight,
    maxPoints: calculateSectionMaxPoints(
      sectionWeight.percentage,
      formMaxScore,
    ),
  };
}

/** Recalcula o `maxPoints` de todas as seções e questões. */
export function recalculateAllWeights(
  sections: FormSection[],
  formMaxScore: number,
): FormSection[] {
  return sections.map((section) => {
    if (!section.weight?.enabled) return section;

    // Recalcula peso da seção
    const updatedSectionWeight = recalculateSectionWeight(
      section.weight,
      formMaxScore,
    );

    // Recalcula pesos das questões (preservando percentuais, reescalando dependentes)
    const updatedContent = section.content.map((item) => {
      if (!isFormQuestion(item) || !item.weight?.enabled) return item;

      const newMaxPoints = calculateQuestionMaxPoints(
        item.weight.percentage,
        updatedSectionWeight.percentage,
        formMaxScore,
      );

      return applyQuestionMaxPoints(item, newMaxPoints);
    });

    return {
      ...section,
      weight: updatedSectionWeight,
      content: updatedContent,
    };
  });
}

/** Converte `scoringMode`/`maxScore` das settings no trecho equivalente de `FormScoringConfig`. */
export function syncScoringConfigWithSettings(
  scoringMode: ScoringMode,
  maxScore: number,
): { enabled: boolean; maxScore: number; scale: { min: number; max: number } } {
  return {
    enabled: scoringMode !== "none",
    maxScore,
    scale: { min: 0, max: maxScore },
  };
}
