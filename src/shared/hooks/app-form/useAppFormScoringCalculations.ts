import { useCallback, useMemo } from "react";
import {
  FormQuestion,
  isFormQuestion,
} from "@/features/form/types/form-content.types";
import {
  FormScoreResult,
  QuestionScoreResult,
  SectionScoreResult,
  AverageScoreValidation,
} from "@/features/form/types/form-scoring-response.types";
import {
  calculateCheckboxesPoints,
  calculateCheckboxGridPoints,
  calculateDropdownPoints,
  calculateGridPoints,
  calculateLinearScalePoints,
  calculateMultipleChoicePoints,
  calculateRatingPoints,
  withOtherOption,
} from "@/shared/lib/scoring/auto-scoring-calculations";
import { toOptionId } from "@/shared/lib/validation/question-answer-validation";
import { LinearScaleConfig } from "@/features/form/types/form-question-config.types";
import { FormSection } from "@/features/form/types/form.types";
import {
  FormResponses,
  FormScoringData,
  QuestionResponseValue,
  QuestionScoringData,
} from "@/features/form/types/form.response.types";
import { FormSettings } from "@/features/form/types/form-settings.types";
import { FormScoringConfig } from "@/features/form/types/form-scoring.types";
import {
  resolveFormFlow,
  toAnswersByQuestionId,
} from "@/shared/lib/form-flow/formFlow";

// Props para o hook de cálculos
export interface UseAppFormScoringCalculationsProps {
  formId: string | null;
  sections: FormSection[];
  responses: FormResponses;
  scoringData: FormScoringData;
  formSettings: FormSettings;
  scoringConfig: FormScoringConfig;
  isPreview?: boolean;
}

// Hook principal para cálculos de scoring do formulário do app
export const useAppFormScoringCalculations = ({
  formId,
  sections,
  responses,
  scoringData,
  formSettings,
  scoringConfig,
  isPreview = false,
}: UseAppFormScoringCalculationsProps) => {
  // Seções percorridas e questões visíveis: só elas entram na nota.
  const { reachableSectionIds, activeQuestionIds } = useMemo(
    () => resolveFormFlow(sections, toAnswersByQuestionId(responses)),
    [sections, responses],
  );

  /**
   * Calcula pontuação de uma questão específica
   * Agora considera scoringData para questões manuais
   */
  const calculateQuestionScore = useCallback(
    (
      question: FormQuestion,
      sectionId: string,
      response: QuestionResponseValue,
      questionScoringData?: QuestionScoringData,
    ): QuestionScoreResult => {
      const questionId = question.id;
      const weight = question.weight;

      // Se não tem peso, retorna score vazio
      if (!weight?.enabled) {
        return {
          questionId,
          sectionId,
          scoringType: "none",
          earnedPoints: 0,
          maxPoints: 0,
          percentage: 0,
          isAnswered: false,
          requiresManualReview: false,
        };
      }

      const scoringType = weight.scoringType;
      const maxPoints = weight.maxPoints;
      const isAnswered =
        response !== undefined && response !== null && response !== "";

      let earnedPoints = 0;
      let requiresManualReview = false;

      // Se não respondeu, retorna 0
      if (!isAnswered) {
        return {
          questionId,
          sectionId,
          scoringType,
          earnedPoints: 0,
          maxPoints,
          percentage: 0,
          isAnswered: false,
          requiresManualReview: scoringType === "manual",
        };
      }

      // Calcula pontos baseado no tipo de scoring
      switch (scoringType) {
        case "auto": {
          // Calcula automaticamente baseado no tipo de questão
          const questionType = question.questionType;

          switch (questionType) {
            case "linear_scale":
              if (question.scale && typeof response === "number") {
                const questionScaleConfig = question.scale as LinearScaleConfig;
                earnedPoints = calculateLinearScalePoints(
                  response,
                  questionScaleConfig.min,
                  questionScaleConfig.max,
                  maxPoints,
                );
              }
              break;

            case "rating":
              if (question.scale && typeof response === "number") {
                earnedPoints = calculateRatingPoints(
                  response,
                  question.scale.max,
                  maxPoints,
                );
              }
              break;

            case "multiple_choice":
              if (typeof response === "string" && question.options) {
                earnedPoints = calculateMultipleChoicePoints(
                  toOptionId(response),
                  withOtherOption(question.options, question.optionsConfig),
                );
              }
              break;

            case "checkboxes":
              if (Array.isArray(response) && question.options) {
                earnedPoints = calculateCheckboxesPoints(
                  (response as string[]).map(toOptionId),
                  withOtherOption(question.options, question.optionsConfig),
                  maxPoints,
                  "capped",
                );
              }
              break;

            case "dropdown":
              if (typeof response === "string" && question.options) {
                earnedPoints = calculateDropdownPoints(
                  toOptionId(response),
                  withOtherOption(question.options, question.optionsConfig),
                );
              }
              break;

            case "multiple_choice_grid":
              if (typeof response === "object" && question.gridWeights && question.grid) {
                earnedPoints = calculateGridPoints(
                  response as Record<string, string>,
                  question.gridWeights.weights,
                  question.grid,
                );
              }
              break;

            case "checkbox_grid":
              if (typeof response === "object" && question.gridWeights && question.grid) {
                earnedPoints = calculateCheckboxGridPoints(
                  response as Record<string, string[]>,
                  question.gridWeights.weights,
                  question.grid,
                  maxPoints,
                );
              }
              break;
          }
          break;
        }

        case "manual": {
          // BUSCA RUBRICA DOS SCORING DATA
          const rubricData = questionScoringData?.rubric;

          if (rubricData?.selectedLevelId && rubricData?.points !== undefined) {
            earnedPoints = rubricData.points;

            return {
              questionId,
              sectionId,
              scoringType,
              earnedPoints,
              maxPoints,
              percentage: (earnedPoints / maxPoints) * 100,
              isAnswered: true,
              requiresManualReview: false,
              rubricResponse: {
                selectedLevelId: rubricData.selectedLevelId,
                levelLabel: rubricData.levelLabel,
                points: rubricData.points,
                justification: rubricData.justification,
              },
            };
          } else {
            // Manual sem rubrica = precisa revisão
            requiresManualReview = true;
          }
          break;
        }

        case "none":
        default:
          break;
      }

      const percentage = maxPoints > 0 ? (earnedPoints / maxPoints) * 100 : 0;

      return {
        questionId,
        sectionId,
        scoringType,
        earnedPoints,
        maxPoints,
        percentage,
        isAnswered,
        requiresManualReview,
      };
    },
    [],
  );

  /**
   * Calcula pontuação de uma seção
   */
  const calculateSectionScore = useCallback(
    (sectionId: string): SectionScoreResult => {
      const section = sections.find((s) => s.id === sectionId);

      if (!section || !section.weight?.enabled) {
        return {
          sectionId,
          sectionTitle: section?.title,
          earnedPoints: 0,
          maxPoints: 0,
          percentage: 0,
          questionsScore: [],
        };
      }

      const questions = section.content.filter(isFormQuestion);
      const questionsScore: QuestionScoreResult[] = [];
      let totalEarned = 0;
      let totalMax = 0;

      questions.forEach((question) => {
        if (!question.weight?.enabled) return;
        if (!activeQuestionIds.has(question.id)) return;

        const response = responses[question.id];
        const questionScoringData = scoringData[question.id]; // ⭐ BUSCA SCORING DATA

        const score = calculateQuestionScore(
          question,
          sectionId,
          response,
          questionScoringData, // ⭐ PASSA SCORING DATA
        );

        questionsScore.push(score);
        totalEarned += score.earnedPoints;
        totalMax += score.maxPoints;
      });

      // Os pontos ganhos são reescalados para o peso da seção: o peso de uma
      // questão oculta é redistribuído proporcionalmente às visíveis, então
      // nota máxima nas questões vistas = nota máxima da seção. Sem questão
      // ativa pontuável a seção sai do cálculo (maxPoints 0).
      const percentage = totalMax > 0 ? (totalEarned / totalMax) * 100 : 0;
      const maxPoints = totalMax > 0 ? section.weight.maxPoints : 0;

      // Valor efetivo por questão (o que o respondente vê quando os pesos são exibidos): igual ao configurado
      // enquanto nenhuma questão da seção está oculta; cresce proporcionalmente quando alguma está.
      const factor = totalMax > 0 ? maxPoints / totalMax : 1;

      return {
        sectionId,
        sectionTitle: section.title,
        earnedPoints: totalMax > 0 ? totalEarned * factor : 0,
        maxPoints,
        percentage,
        questionsScore:
          factor === 1
            ? questionsScore
            : questionsScore.map((score) => ({
                ...score,
                earnedPoints: score.earnedPoints * factor,
                maxPoints: score.maxPoints * factor,
              })),
      };
    },
    [sections, responses, scoringData, calculateQuestionScore, activeQuestionIds], // ⭐ ADICIONA scoringData
  );

  /**
   * Calcula pontuação total do formulário
   */
  const calculateFormScore = useCallback((): FormScoreResult => {
    const sectionsScore: SectionScoreResult[] = [];
    let totalEarned = 0;
    let totalMax = 0;
    let answeredCount = 0;
    let totalQuestionsWithWeight = 0;
    let needsReviewCount = 0;

    sections.forEach((section) => {
      if (!section.weight?.enabled || !reachableSectionIds.has(section.id)) return;

      const sectionScore = calculateSectionScore(section.id);
      sectionsScore.push(sectionScore);

      totalEarned += sectionScore.earnedPoints;
      totalMax += sectionScore.maxPoints;

      sectionScore.questionsScore.forEach((qScore) => {
        totalQuestionsWithWeight++;
        if (qScore.isAnswered) answeredCount++;
        if (qScore.requiresManualReview) needsReviewCount++;
      });
    });

    const finalPercentage = totalMax > 0 ? (totalEarned / totalMax) * 100 : 0;
    const finalScore = (finalPercentage / 100) * (scoringConfig.maxScore ?? 10);

    // Validação de média
    const averageScore = formSettings.evaluation.setAverageScore
      ? formSettings.evaluation.averageScore
      : undefined;

    const isBelowAverage =
      averageScore !== undefined && finalScore < averageScore;
    const requiresJustification =
      isBelowAverage &&
      formSettings.evaluation.requireJustificationBelowAverage;

    return {
      formId: formId || "",
      totalEarnedPoints: totalEarned,
      totalMaxPoints: totalMax,
      finalScore: Math.round(finalScore * 100) / 100,
      finalPercentage: Math.round(finalPercentage * 100) / 100,
      sectionsScore,
      answeredQuestions: answeredCount,
      totalQuestions: totalQuestionsWithWeight,
      questionsNeedingReview: needsReviewCount,
      averageScore,
      isBelowAverage,
      requiresJustification,
    };
  }, [
    sections,
    formId,
    scoringConfig,
    formSettings,
    calculateSectionScore,
    reachableSectionIds,
  ]);

  /**
   * Valida se nota está abaixo da média
   */
  const validateAverageScore = useCallback(
    (): AverageScoreValidation => {
      const averageScore = formSettings.evaluation.setAverageScore
        ? formSettings.evaluation.averageScore
        : undefined;

      if (averageScore === undefined) {
        return {
          isBelowAverage: false,
          requiresJustification: false,
          difference: 0,
        };
      }

      const scoreResult = calculateFormScore();
      const totalScore = scoreResult.finalScore;

      const isBelowAverage = totalScore < averageScore;
      const requiresJustification =
        isBelowAverage &&
        formSettings.evaluation.requireJustificationBelowAverage;
      const difference = totalScore - averageScore;

      return {
        isBelowAverage,
        requiresJustification,
        difference: Math.round(difference * 100) / 100,
      };
    },
    [formSettings, calculateFormScore],
  );

  // Calcula score em tempo real (memoizado)
  const currentScore = useMemo(() => {
    if (!scoringConfig.enabled) return null;
    return calculateFormScore();
  }, [scoringConfig.enabled, calculateFormScore]);

  // Submit com cálculo de scoring
  const submitWithScoring = useCallback(
    async (generalComment?: string): Promise<FormScoreResult | null> => {
      if (!scoringConfig.enabled) return null;

      const score = calculateFormScore();

      if (isPreview) {
        console.log("=== PREVIEW SCORING RESULT ===");
        console.log(
          "Final Score:",
          score.finalScore,
          "/",
          scoringConfig.maxScore,
        );
        console.log("Percentage:", score.finalPercentage.toFixed(2) + "%");
        console.log("Below Average:", score.isBelowAverage);
        console.log("Requires Justification:", score.requiresJustification);
        console.log("Sections Breakdown:", score.sectionsScore);
        console.log("Questions Needing Review:", score.questionsNeedingReview);
        console.log("General Comment:", generalComment);
        console.log("==============================");
        return score;
      } else {
        // TODO: Enviar para API
        console.log("=== REAL SCORING - SENDING TO BACKEND ===");
        console.log("Score Data:", score);
        console.log("General Comment:", generalComment);
        console.log("==========================================");

        // Simula delay de rede
        await new Promise((resolve) => setTimeout(resolve, 1000));

        return score;
      }
    },
    [scoringConfig, isPreview, calculateFormScore],
  );

  return {
    currentScore,
    calculateQuestionScore,
    calculateSectionScore,
    calculateFormScore,
    validateAverageScore,
    submitWithScoring,
  };
};
