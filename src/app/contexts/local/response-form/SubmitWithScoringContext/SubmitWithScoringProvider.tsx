import React, { useMemo, useCallback } from "react";
import { OnSubmitResponseFormSuccessParams, useAppFormSubmission } from "@/shared/hooks/app-form/useAppFormSubmission";
import { useResponseScoringCalculations } from "../ResponseScoringCalculationsContext";
import { useAnimatedLoading } from "@/shared/hooks/loading/useAnimatedLoading";
import { useProgressSimulation } from "@/shared/hooks/ui/progress-bar/useProgressSimulation";
import { SubmitWithScoringContext } from "./SubmitWithScoringContext";
import { SubmitWithScoringProviderProps } from "./types";
import { useResponseFormData } from "../ResponseFormDataContext";
import { useResponseScoringData } from "../ResponseScoringDataContext";
import { useResponseFormCleaning } from "../ResponseFormCleaningContext";
import { useResponseFormValidation } from "../ResponseFormValidationContext";
import { useSubmitConfirmation } from "../SubmitConfirmationContext";
import { useResponseFormResult } from "../ResponseFormResultContext";

export const SubmitWithScoringProvider: React.FC<SubmitWithScoringProviderProps> = ({
    formId,
    sections,
    isPreview = false,
    clearAutoSave,
    markAsSaved,
    children,
}) => {
    const { showFormSubmitLoading, hideLoading, updateProgress } = useAnimatedLoading();
    const progressSimulation = useProgressSimulation();

    const { responses } = useResponseFormData();
    const { scoringData } = useResponseScoringData();
    const { handleClearAll } = useResponseFormCleaning();
    const { validateResponses } = useResponseFormValidation();
    const { openConfirmation } = useSubmitConfirmation();

    // currentScore é o FormScoreResult calculado em tempo real — fonte de verdade do score
    const { validateAverageScore, currentScore } = useResponseScoringCalculations();

    // Nullable — não existe fora do contexto de preview
    const resultContext = useResponseFormResult();

    const handleStartFormSubmission = useCallback(async () => {
        const result = await validateResponses();
        if (!result.isValid) return;
        openConfirmation();
    }, [validateResponses, openConfirmation]);

    const handleSubmitSuccess = useCallback(
        ({ responses: submittedResponses, scoringData: submittedScoringData }: OnSubmitResponseFormSuccessParams) => {
            progressSimulation.complete((progress) => updateProgress(progress));
            hideLoading();
            if (clearAutoSave) clearAutoSave();
            // currentScore já é o FormScoreResult atualizado — capturado no momento do callback
            resultContext?.saveResult(submittedResponses, currentScore ?? null, submittedScoringData);
        },
        [progressSimulation, updateProgress, hideLoading, clearAutoSave, resultContext, currentScore],
    );

    const {
        checkIfRequiresJustification,
        executeSubmit,
        cancelJustification,
        isSubmitting,
        isSubmitSuccess,
        resetFormSuccess: baseResetFormSuccess,
        requiresJustification,
    } = useAppFormSubmission({
        formId,
        sections,
        responses,
        scoringData,
        isPreview,
        validateAverageScore,
        onSuccess: handleSubmitSuccess,
        onError: (error) => {
            hideLoading();
            alert(`Erro: ${error.message}`);
        },
        onReset: () => {
            handleClearAll();
            resultContext?.clearResult();
            if (markAsSaved) markAsSaved();
        },
    });

    const checkScoring = useCallback(async (): Promise<boolean> => {
        return await checkIfRequiresJustification();
    }, [checkIfRequiresJustification]);

    const submitWithoutJustification = useCallback(async () => {
        showFormSubmitLoading("Enviando formulário", true);
        await executeSubmit();
    }, [executeSubmit, showFormSubmitLoading]);

    const submitWithJustification = useCallback(
        async (justification: string) => {
            showFormSubmitLoading("Enviando formulário", true);
            await executeSubmit(justification);
        },
        [executeSubmit, showFormSubmitLoading],
    );

    const cancelSubmitJustification = useCallback(() => {
        cancelJustification();
    }, [cancelJustification]);

    const value = useMemo(
        () => ({
            isSubmitting,
            isSubmitSuccess,
            requiresJustification,
            scoreResult: currentScore ?? null,  // Resultado da pontuação final calculada
            checkScoring,
            submitWithoutJustification,
            submitWithJustification,
            cancelSubmitJustification,
            resetFormSuccess: baseResetFormSuccess,
            handleStartFormSubmission,
        }),
        [
            isSubmitting,
            isSubmitSuccess,
            requiresJustification,
            currentScore,
            checkScoring,
            submitWithoutJustification,
            submitWithJustification,
            cancelSubmitJustification,
            baseResetFormSuccess,
            handleStartFormSubmission,
        ],
    );

    return (
        <SubmitWithScoringContext.Provider value={value}>
            {children}
        </SubmitWithScoringContext.Provider>
    );
};

SubmitWithScoringProvider.displayName = "SubmitWithScoringProvider";