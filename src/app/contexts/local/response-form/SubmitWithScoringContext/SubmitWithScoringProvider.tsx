import React, { useMemo, useCallback, useState } from "react";
import { DEFAULT_MAX_SCORE, parseManualFinalGrade } from "@/shared/lib/scoring/gradeMode";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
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
    gradeMode = "none",
    maxScore = DEFAULT_MAX_SCORE,
    generalCommentEnabled = false,
    initialGeneralComment = "",
    clearAutoSave,
    markAsSaved,
    onSubmit,
    children,
}) => {
    const [manualFinalGrade, setManualFinalGradeState] = useState("");
    const [manualFinalGradeError, setManualFinalGradeError] = useState<string | null>(null);
    const [generalComment, setGeneralComment] = useState(initialGeneralComment);

    const setManualFinalGrade = useCallback((raw: string) => {
        setManualFinalGradeState(raw);
        setManualFinalGradeError(null);
    }, []);

    const validateManualFinalGrade = useCallback((): boolean => {
        if (gradeMode !== "manual") return true;
        const parsed = parseManualFinalGrade(manualFinalGrade, maxScore);
        setManualFinalGradeError(parsed.ok ? null : parsed.error);
        return parsed.ok;
    }, [gradeMode, manualFinalGrade, maxScore]);

    // Só no modo manual; o servidor ignora a nota nos demais e é quem valida de verdade.
    const getFinalGrade = useCallback((): number | undefined => {
        if (gradeMode !== "manual") return undefined;
        const parsed = parseManualFinalGrade(manualFinalGrade, maxScore);
        return parsed.ok ? parsed.value : undefined;
    }, [gradeMode, manualFinalGrade, maxScore]);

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
        getFinalGrade,
        submitOverride: onSubmit,
        onSuccess: handleSubmitSuccess,
        onError: (error) => {
            hideLoading();
            requestToastService.error(stripApiErrorPrefix(getRequestErrorMessage(error)) || "Não foi possível enviar a avaliação.");
        },
        onReset: () => {
            handleClearAll();
            resultContext?.clearResult();
            if (markAsSaved) markAsSaved();
        },
    });

    const checkScoring = useCallback(async (): Promise<boolean> => {
        // O comentário já escrito no painel de conclusão cumpre a justificativa de nota abaixo da média.
        if (generalCommentEnabled && generalComment.trim()) return false;
        return await checkIfRequiresJustification();
    }, [checkIfRequiresJustification, generalCommentEnabled, generalComment]);

    const submitWithoutJustification = useCallback(async () => {
        showFormSubmitLoading("Enviando formulário", true);
        // Texto vazio é enviado de propósito: apaga o comentário de uma avaliação reaberta.
        await executeSubmit(generalCommentEnabled ? generalComment.trim() : undefined);
    }, [executeSubmit, showFormSubmitLoading, generalCommentEnabled, generalComment]);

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
            gradeMode,
            maxScore,
            manualFinalGrade,
            setManualFinalGrade,
            manualFinalGradeError,
            validateManualFinalGrade,
            generalCommentEnabled,
            generalComment,
            setGeneralComment,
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
            gradeMode,
            maxScore,
            manualFinalGrade,
            setManualFinalGrade,
            manualFinalGradeError,
            validateManualFinalGrade,
            generalCommentEnabled,
            generalComment,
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