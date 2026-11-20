// scoring-validation.helpers.ts
import { FormSection } from "@/features/form/types/form.types";
import { Form } from "@/features/form/types/form.types";
import { FormQuestion, isFormQuestion } from "@/features/form/types/form-content.types";
import {
  questionHasChoiceWeights,
  questionHasGridWeights,
} from "@/features/form/types/form-question-config.types";
import { withOtherAsOption } from "./rescale";
import { validateRubricLevels } from "./rubrics";
import { calculateFormTotalPoints } from "./calculations";
import { canQuestionHaveWeight } from "./compability";
import { formatPoints } from "@/shared/utils/points/formatPoints";

// TIPOS DE VALIDAÇÃO

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface QuestionReference {
  sectionId: string;
  questionId: string;
  sectionTitle?: string;
  questionText?: string;
}

// VALIDAÇÃO DE SEÇÕES

/**
 * Valida se seção pode ter peso
 * Uma seção só pode ter peso se tiver pelo menos uma questão pontuável
 */
export function canSectionHaveWeight(section: FormSection): boolean {
  const questions = section.content.filter(isFormQuestion);

  // Precisa ter pelo menos uma questão
  if (questions.length === 0) return false;

  // Pelo menos uma questão deve ser pontuável
  return questions.some((q) => canQuestionHaveWeight(q.questionType));
}

/**
 * Valida seção completa
 * @param section - Seção a validar
 * @param formMaxScore - Nota máxima do formulário
 * @returns Resultado da validação
 */
export function validateSection(section: FormSection): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Peso desativado: só não pode sobrar pergunta pontuada (os pontos dela não entrariam em lugar nenhum).
  if (!section.weight?.enabled) {
    if (section.content.filter(isFormQuestion).some((q) => q.weight?.enabled)) {
      errors.push(`Seção "${section.title || "Sem título"}" tem perguntas pontuadas mas está sem peso`);
    }
    return { isValid: errors.length === 0, errors, warnings };
  }

  // Verifica se seção pode ter peso
  if (!canSectionHaveWeight(section)) {
    errors.push(
      `Seção "${section.title || "Sem título"}" não tem questões pontuáveis`,
    );
  }

  // Valida percentual
  if (section.weight.percentage < 0 || section.weight.percentage > 100) {
    errors.push(
      `Seção "${section.title || "Sem título"}": percentual inválido (${section.weight.percentage}%)`,
    );
  }

  // Valida questões
  const questions = section.content.filter(isFormQuestion);
  const questionsWithWeight = questions.filter((q) => q.weight?.enabled);

  if (questionsWithWeight.length === 0 && section.weight.enabled) {
    errors.push(
      `Seção "${section.title || "Sem título"}" tem peso ativo mas nenhuma questão com peso`,
    );
  }

  // Valida soma dos pesos das questões
  const totalQuestionPercentage = questionsWithWeight.reduce(
    (sum, q) => sum + (q.weight?.percentage || 0),
    0,
  );

  const tolerance = 0.1; // Tolerância de 0.1% por arredondamento
  if (
    Math.abs(totalQuestionPercentage - 100) > tolerance &&
    questionsWithWeight.length > 0
  ) {
    errors.push(
      `Seção "${section.title || "Sem título"}": pesos das questões somam ${totalQuestionPercentage.toFixed(2)}% (esperado: 100%)`,
    );
  }

  // Valida rubricas das questões manuais
  questions.forEach((question) => {
    if (question.weight?.enabled && question.weight.scoringType === "manual") {
      if (question.rubric?.enabled) {
        const rubricValidation = validateRubricLevels(
          question.rubric.levels,
          question.weight.maxPoints,
        );

        if (!rubricValidation.isValid) {
          errors.push(
            ...rubricValidation.errors.map(
              (err) =>
                `Questão "${question.question || "Sem título"}" na seção "${section.title || "Sem título"}": ${err}`,
            ),
          );
        }
      } else {
        warnings.push(
          `Questão "${question.question || "Sem título"}" (manual) não tem rubrica configurada`,
        );
      }
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// VALIDAÇÃO DE PESOS GERAIS

/**
 * Valida consistência de pesos do formulário inteiro
 * @param sections - Seções do formulário
 * @returns Resultado da validação
 */
export function validateWeightConsistency(
  sections: FormSection[],
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const sectionsWithWeight = sections.filter((s) => s.weight?.enabled);

  if (sectionsWithWeight.length === 0) {
    return {
      isValid: true,
      errors,
      warnings: ["Nenhuma seção tem peso ativo"],
    };
  }

  // Valida soma dos pesos das seções
  const totalSectionPercentage = sectionsWithWeight.reduce(
    (sum, s) => sum + (s.weight?.percentage || 0),
    0,
  );

  const tolerance = 0.1;
  if (Math.abs(totalSectionPercentage - 100) > tolerance) {
    errors.push(
      `Pesos das seções somam ${totalSectionPercentage.toFixed(2)}% (esperado: 100%)`,
    );
  }

  // Valida cada seção individualmente
  sectionsWithWeight.forEach((section, index) => {
    if (!section.weight) return;

    if (section.weight.percentage <= 0) {
      warnings.push(
        `Seção "${section.title || `#${index + 1}`}" tem peso zero ou negativo`,
      );
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// VALIDAÇÃO COMPLETA DO FORMULÁRIO

/**
 * Valida se formulário está pronto para scoring
 * @param form - Formulário completo
 * @returns Resultado da validação
 */
export function validateFormScoring(form: Form): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Se scoring não está ativo, não valida
  if (!form.scoring?.enabled) {
    return {
      isValid: true,
      errors,
      warnings: ["Sistema de pontuação não está ativo"],
    };
  }

  if (!form.scoring.maxScore) {
    errors.push("Nota máxima não configurada");
    return {
      isValid: false,
      errors,
      warnings,
    };
  }

  // Valida configuração global
  if (form.scoring.maxScore <= 0) {
    errors.push("Nota máxima deve ser maior que zero");
  }

  if (form.scoring.scale.min >= form.scoring.scale.max) {
    errors.push("Escala de pontuação inválida (min >= max)");
  }

  // Valida consistência de pesos
  const weightValidation = validateWeightConsistency(form.sections);
  errors.push(...weightValidation.errors);
  warnings.push(...weightValidation.warnings);

  // Valida cada seção
  form.sections.forEach((section) => {
    const sectionValidation = validateSection(section);
    errors.push(...sectionValidation.errors);
    warnings.push(...sectionValidation.warnings);
  });

  // Valida total de pontos
  const totalPoints = calculateFormTotalPoints(
    form.sections,
    form.scoring.maxScore,
  );

  const tolerance = 0.1;
  if (Math.abs(totalPoints - form.scoring.maxScore) > tolerance) {
    errors.push(
      `Total de pontos calculado (${formatPoints(totalPoints)}) difere da nota máxima (${formatPoints(form.scoring.maxScore)})`,
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// BUSCA DE QUESTÕES/SEÇÕES COM PROBLEMAS

/**
 * Encontra questões sem peso em modo scoring ativo
 * @param sections - Seções do formulário
 * @returns Array de referências às questões sem peso
 */
export function findQuestionsWithoutWeight(
  sections: FormSection[],
): QuestionReference[] {
  const questionsWithoutWeight: QuestionReference[] = [];

  sections.forEach((section) => {
    // Só verifica em seções com peso ativo
    if (!section.weight?.enabled) return;

    const questions = section.content.filter(isFormQuestion);

    questions.forEach((question) => {
      // Só considera questões pontuáveis
      if (!canQuestionHaveWeight(question.questionType)) return;

      if (!question.weight?.enabled) {
        questionsWithoutWeight.push({
          sectionId: section.id,
          questionId: question.id,
          sectionTitle: section.title,
          questionText: question.question,
        });
      }
    });
  });

  return questionsWithoutWeight;
}

/**
 * Encontra seções sem peso em modo scoring ativo
 * @param sections - Seções do formulário
 * @returns Array de IDs de seções sem peso
 */
export function findSectionsWithoutWeight(sections: FormSection[]): string[] {
  return sections
    .filter((section) => {
      // Pode ter peso (tem questões pontuáveis)
      if (!canSectionHaveWeight(section)) return false;

      // Mas não tem peso ativo
      return !section.weight?.enabled;
    })
    .map((s) => s.id);
}

/**
 * Encontra questões manuais sem rubrica
 * @param sections - Seções do formulário
 * @returns Array de referências às questões sem rubrica
 */
export function findManualQuestionsWithoutRubric(
  sections: FormSection[],
): QuestionReference[] {
  const questionsWithoutRubric: QuestionReference[] = [];

  sections.forEach((section) => {
    const questions = section.content.filter(isFormQuestion);

    questions.forEach((question) => {
      if (
        question.weight?.enabled &&
        question.weight.scoringType === "manual" &&
        !question.rubric?.enabled
      ) {
        questionsWithoutRubric.push({
          sectionId: section.id,
          questionId: question.id,
          sectionTitle: section.title,
          questionText: question.question,
        });
      }
    });
  });

  return questionsWithoutRubric;
}

/**
 * Questão automática de escolha/grade com peso, mas sem nenhuma opção/célula valendo mais que 0: qualquer resposta
 * dá 0. O back aplica a mesma regra na publicação (`autoScoringIssues.helper.ts`).
 */
export function isAutoQuestionWithoutPoints(question: FormQuestion): boolean {
  if (!question.weight?.enabled || question.weight.scoringType !== "auto") return false;
  if (questionHasChoiceWeights(question)) {
    return !withOtherAsOption(question).some((opt) => opt.weight?.enabled && opt.weight.points > 0);
  }
  if (questionHasGridWeights(question)) {
    return !(question.gridWeights?.enabled && Object.values(question.gridWeights.weights).some((pts) => pts > 0));
  }
  return false;
}

/** Questões automáticas sem pontos (ver `isAutoQuestionWithoutPoints`) das seções com peso. */
export function findAutoQuestionsWithoutPoints(sections: FormSection[]): QuestionReference[] {
  return sections
    .filter((section) => section.weight?.enabled)
    .flatMap((section) =>
      section.content
        .filter(isFormQuestion)
        .filter(isAutoQuestionWithoutPoints)
        .map((question) => ({
          sectionId: section.id,
          questionId: question.id,
          sectionTitle: section.title,
          questionText: question.question,
        })),
    );
}

// VALIDAÇÕES ESPECÍFICAS

/**
 * Valida se percentual está dentro do range válido
 */
export function isValidPercentage(value: number): boolean {
  return value >= 0 && value <= 100 && !isNaN(value);
}

/**
 * Valida se array de percentuais soma 100%
 */
export function percentagesSumTo100(
  percentages: number[],
  tolerance: number = 0.1,
): boolean {
  const sum = percentages.reduce((acc, p) => acc + p, 0);
  return Math.abs(sum - 100) <= tolerance;
}

/**
 * Verifica se formulário tem pelo menos uma questão pontuável
 */
export function hasScorableQuestions(sections: FormSection[]): boolean {
  return sections.some((section) => {
    const questions = section.content.filter(isFormQuestion);
    return questions.some((q) => canQuestionHaveWeight(q.questionType));
  });
}

/**
 * Verifica se seção tem questões que precisam de rubrica configurada
 */
export function hasManualQuestionsNeedingRubric(section: FormSection): boolean {
  const questions = section.content.filter(isFormQuestion);

  return questions.some(
    (q) =>
      q.weight?.enabled &&
      q.weight.scoringType === "manual" &&
      !q.rubric?.enabled,
  );
}

/**
 * Calcula estatísticas de scoring do formulário
 * Útil para dashboards e relatórios
 */
export function calculateScoringStats(sections: FormSection[]): {
  totalSections: number;
  sectionsWithWeight: number;
  totalQuestions: number;
  questionsWithWeight: number;
  autoScoringQuestions: number;
  manualScoringQuestions: number;
  questionsWithRubric: number;
  averageSectionWeight: number;
  averageQuestionWeight: number;
} {
  const sectionsWithWeight = sections.filter((s) => s.weight?.enabled);

  let totalQuestions = 0;
  let questionsWithWeight = 0;
  let autoScoringQuestions = 0;
  let manualScoringQuestions = 0;
  let questionsWithRubric = 0;
  let totalQuestionPercentage = 0;

  sections.forEach((section) => {
    const questions = section.content.filter(isFormQuestion);
    totalQuestions += questions.length;

    questions.forEach((q) => {
      if (q.weight?.enabled) {
        questionsWithWeight++;
        totalQuestionPercentage += q.weight.percentage;

        if (q.weight.scoringType === "auto") {
          autoScoringQuestions++;
        } else if (q.weight.scoringType === "manual") {
          manualScoringQuestions++;
          if (q.rubric?.enabled) {
            questionsWithRubric++;
          }
        }
      }
    });
  });

  const totalSectionPercentage = sectionsWithWeight.reduce(
    (sum, s) => sum + (s.weight?.percentage || 0),
    0,
  );

  return {
    totalSections: sections.length,
    sectionsWithWeight: sectionsWithWeight.length,
    totalQuestions,
    questionsWithWeight,
    autoScoringQuestions,
    manualScoringQuestions,
    questionsWithRubric,
    averageSectionWeight:
      sectionsWithWeight.length > 0
        ? totalSectionPercentage / sectionsWithWeight.length
        : 0,
    averageQuestionWeight:
      questionsWithWeight > 0
        ? totalQuestionPercentage / questionsWithWeight
        : 0,
  };
}
