// CÁLCULO DE PONTOS

import { FormQuestion, isFormQuestion } from "@/shared/types/features/form/form-content.types";
import { QuestionWeight, ScoringMode, SectionWeight } from "@/shared/types/features/form/form-scoring.types";
import { FormSection } from "@/shared/types/features/form/form.types";

/**
 * Calcula pontos máximos de uma questão com base no peso e escala
 * @param questionPercentage - Peso da questão dentro da seção (0-100)
 * @param sectionPercentage - Peso da seção no formulário (0-100)
 * @param formMaxScore - Nota máxima do formulário (ex: 10, 100)
 * @returns Pontos máximos que a questão vale
 *
 * @example
 * calculateQuestionMaxPoints(60, 40, 10)
 * // Questão vale 60% de uma seção que vale 40% (4 pts) de um formulário com nota máxima 10
 * // = 2.4 pontos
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

/**
 * Calcula pontos máximos de uma seção
 * @param sectionPercentage - Peso da seção (0-100)
 * @param formMaxScore - Nota máxima do formulário
 * @returns Pontos máximos da seção
 *
 * @example
 * calculateSectionMaxPoints(40, 10)
 * // Seção vale 40% de um formulário com nota máxima 10
 * // = 4 pontos
 */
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

/**
 * Calcula pontuação total do formulário (soma de todos os pesos configurados)
 * Útil para validar se a distribuição está correta
 * @param sections - Seções do formulário
 * @param formMaxScore - Nota máxima configurada
 * @returns Total de pontos considerando todos os pesos ativos
 */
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


/**
 * Atualiza maxPoints de um QuestionWeight baseado em percentuais
 * @param questionWeight - Peso atual da questão
 * @param sectionWeight - Peso da seção pai
 * @param formMaxScore - Nota máxima do formulário
 * @returns QuestionWeight atualizado
 */
export function recalculateQuestionWeight(
  questionWeight: QuestionWeight,
  sectionWeight: SectionWeight,
  formMaxScore: number,
): QuestionWeight {
  return {
    ...questionWeight,
    maxPoints: calculateQuestionMaxPoints(
      questionWeight.percentage,
      sectionWeight.percentage,
      formMaxScore,
    ),
  };
}

/**
 * Atualiza maxPoints de um SectionWeight
 * @param sectionWeight - Peso atual da seção
 * @param formMaxScore - Nota máxima do formulário
 * @returns SectionWeight atualizado
 */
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

/**
 * Recalcula todos os maxPoints de seções e questões
 * @param sections - Seções do formulário
 * @param formMaxScore - Nota máxima do formulário
 * @returns Seções com maxPoints recalculados
 */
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

    // Recalcula pesos das questões
    const updatedContent = section.content.map((item) => {
      if (!isFormQuestion(item) || !item.weight?.enabled) return item;

      return {
        ...item,
        weight: recalculateQuestionWeight(
          item.weight,
          updatedSectionWeight,
          formMaxScore,
        ),
      } as FormQuestion;
    });

    return {
      ...section,
      weight: updatedSectionWeight,
      content: updatedContent,
    };
  });
}

/**
 * Sincroniza FormScoringConfig com FormSettings.evaluation
 * @param scoringMode - Modo de scoring das settings
 * @param maxScore - Nota máxima das settings
 * @returns Objeto parcial de FormScoringConfig para atualizar
 */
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
