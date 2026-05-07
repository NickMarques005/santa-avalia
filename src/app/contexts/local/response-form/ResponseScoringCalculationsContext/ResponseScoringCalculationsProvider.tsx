import React, { useCallback, useMemo } from "react";
import { ResponseScoringCalculationsContext } from "./ResponseScoringCalculationsContext";
import { ResponseScoringCalculationsContextValue, ResponseScoringCalculationsProviderProps } from "./types";
import { useAppFormScoringCalculations } from "@/shared/hooks/app-form/useAppFormScoringCalculations";
import { useResponseScoringData } from "@/app/contexts/local/response-form/ResponseScoringDataContext";
import { useResponseFormData } from "@/app/contexts/local/response-form/ResponseFormDataContext";
import { QuestionScoreResult, SectionScoreResult } from "@/shared/types/features/form/form-scoring-response.types";

/**
 * ResponseScoringCalculationsProvider
 *
 * Responsabilidade: calcular scores derivados a partir das respostas
 * e dos dados de scoring brutos.
 */
export const ResponseScoringCalculationsProvider: React.FC<ResponseScoringCalculationsProviderProps> = ({
    formId,
    sections,
    formSettings,
    scoringConfig,
    isPreview = false,
    children,
}) => {
    // Dados brutos de scoring
    const { scoringData } = useResponseScoringData();

    // Respostas do formulário
    const { responses } = useResponseFormData();

    // Hook de cálculos
    const {
        currentScore,
        validateAverageScore,
        submitWithScoring,
    } = useAppFormScoringCalculations({
        formId,
        sections,
        responses,
        scoringData,
        formSettings,
        scoringConfig,
        isPreview,
    });

    // Index para acesso rápido a scores de questões
    const questionScoreIndex = useMemo<Map<string, QuestionScoreResult>>(() => {
        const index = new Map<string, QuestionScoreResult>();
        for (const section of currentScore?.sectionsScore ?? []) {
            for (const q of section.questionsScore) {
                index.set(q.questionId, q);
            }
        }
        return index;
    }, [currentScore?.sectionsScore]);

    const getQuestionScore = useCallback((questionId: string): QuestionScoreResult | null => {
        return questionScoreIndex.get(questionId) ?? null;
    }, [ questionScoreIndex]);

    const getSectionScore = useCallback((sectionId: string): SectionScoreResult | null => {
        if (!currentScore) return null;
        return currentScore.sectionsScore.find((s) => s.sectionId === sectionId) ?? null;
    }, [currentScore]);

    const value: ResponseScoringCalculationsContextValue = useMemo(() => ({
        isEnabled: scoringConfig.enabled ?? false,
        showWeightsToEvaluator: formSettings.evaluation.showWeightsToEvaluator,

        // Score calculations
        currentScore,
        getQuestionScore,
        getSectionScore,
        validateAverageScore,
        submitWithScoring,
    }), [
        scoringConfig.enabled,
        formSettings.evaluation.showWeightsToEvaluator,
        currentScore,
        getQuestionScore,
        getSectionScore,
        validateAverageScore,
        submitWithScoring,
    ]);

    return (
        <ResponseScoringCalculationsContext.Provider value={value}>
            {children}
        </ResponseScoringCalculationsContext.Provider>
    );
};

ResponseScoringCalculationsProvider.displayName = "ResponseScoringCalculationsProvider";