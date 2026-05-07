import { useCallback, useState } from "react";
import { FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";
import { FormSection } from "@/shared/types/features/form/form.types";
import { AverageScoreValidation } from "@/shared/types/features/form/form-scoring-response.types";

export interface OnSubmitResponseFormSuccessParams {
  responses: FormResponses;
  scoringData?: FormScoringData;
}

interface UseAppFormSubmissionOptions {
  formId: string | null;  // ID do formulário
  sections: FormSection[];  // Seções do formulário
  responses: FormResponses;  // Respostas do formulário
  scoringData?: FormScoringData;  // Dados de scoring brutos
  isPreview?: boolean;  // Modo de preview
  onSuccess?: (data: OnSubmitResponseFormSuccessParams) => void;  // Callback para tratar sucesso
  onError?: (error: Error) => void; // Callback para tratar erros
  onReset?: () => void; // Callback para resetar estado de sucesso após um submit bem-sucedido
  validateAverageScore?: () => AverageScoreValidation; // Valida se a nota está abaixo da média e requer justificativa.
}

interface UseAppFormSubmissionReturn {
  checkIfRequiresJustification: () => Promise<boolean>;
  executeSubmit: (justification?: string) => Promise<void>;
  cancelJustification: () => void;
  resetFormSuccess: () => void;

  isSubmitting: boolean;
  isSubmitSuccess: boolean;
  requiresJustification: boolean;
}

/**
 * Hook de submission do formulário.
 *
 * Responsabilidade única: orquestrar o fluxo de envio.
 */
export const useAppFormSubmission = (
  options: UseAppFormSubmissionOptions,
): UseAppFormSubmissionReturn => {
  const {
    formId,
    responses,
    scoringData,
    isPreview = false,
    onSuccess,
    onError,
    onReset,
    validateAverageScore,
  } = options;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [requiresJustification, setRequiresJustification] = useState(false);

  const handlePreviewSubmit = useCallback(
    async (generalComment?: string) => {
      console.log("=== PREVIEW SUBMIT ===");
      console.log("FormId:", formId);
      console.log("Respostas:", responses);
      console.log("Total de respostas:", Object.keys(responses).length);
      if (generalComment) console.log("Justificativa:", generalComment);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Preview: Formulário enviado com sucesso!");
    },
    [formId, responses],
  );

  const handleRealSubmit = useCallback(
    async (generalComment?: string) => {
      console.log("=== REAL SUBMIT ===");
      console.log("FormId:", formId);
      console.log("Respostas:", responses);
      if (generalComment) console.log("Justificativa:", generalComment);
      // TODO: await api.submitForm(formId, { responses, scoringData, generalComment });
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Real: Formulário enviado ao backend!");
    },
    [formId, responses],
  );

  const resetFormSuccess = useCallback(() => {
    setIsSubmitSuccess(false);
    setRequiresJustification(false);
    onReset?.();
  }, [onReset]);

  const cancelJustification = useCallback(() => {
    setRequiresJustification(false);
  }, []);

  // ETAPA 1: Verifica se precisa justificativa (SEM submit, SEM loading)
  const checkIfRequiresJustification = useCallback(async (): Promise<boolean> => {
    if (!formId) {
      onError?.(new Error("FormId não disponível"));
      return false;
    }

    try {
      if (validateAverageScore) {
        const { requiresJustification: needs } = await validateAverageScore();
        if (needs) {
          setRequiresJustification(true);
          return true;
        }
      }
      return false;
    } catch (error) {
      onError?.(error as Error);
      return false;
    }
  }, [formId, validateAverageScore, onError]);

  // ETAPA 2: Executa o submit final (COM loading)
  const executeSubmit = useCallback(
    async (justification?: string) => {
      if (!formId) {
        onError?.(new Error("FormId não disponível"));
        return;
      }

      setIsSubmitting(true);

      try {
        if (isPreview) {
          await handlePreviewSubmit(justification);
        } else {
          await handleRealSubmit(justification);
        }

        setIsSubmitSuccess(true);
        setRequiresJustification(false);
        // Score NÃO passa aqui — quem lê é o SubmitWithScoringProvider via currentScore
        onSuccess?.({ responses, scoringData });
      } catch (error) {
        onError?.(error as Error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      formId,
      isPreview,
      responses,
      scoringData,
      handlePreviewSubmit,
      handleRealSubmit,
      onSuccess,
      onError,
    ],
  );

  return {
    checkIfRequiresJustification,
    executeSubmit,
    cancelJustification,
    resetFormSuccess,
    isSubmitting,
    isSubmitSuccess,
    requiresJustification,
  };
};