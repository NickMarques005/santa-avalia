import { useCallback } from "react";
import { FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";
import { FormScoreResult } from "@/shared/types/features/form/form-scoring-response.types";
import { getFormPreviewResultKey } from "@/shared/constants/storage/local/localStorage-keys";
import { useLocalStorage } from "@/app/contexts/global/storage/LocalStorageContext";
import { FormPreviewResult } from "@/shared/types/features/form/form.draft.types";

interface UsePreviewResultManagerOptions {
  formId: string | null;
}

interface UsePreviewResultManagerReturn {
  savePreviewResult: (
    responses: FormResponses,
    scoreResult: FormScoreResult | null,
    scoringData?: FormScoringData,
  ) => void;
  loadPreviewResult: () => FormPreviewResult | null;
  clearPreviewResult: () => void;
}

/**
 * Gerencia o resultado final do formulário de preview no localStorage.
 * Salva após submit bem-sucedido e permite carregar na página de resultado.
 */
export const usePreviewResultsManager = (
  options: UsePreviewResultManagerOptions,
): UsePreviewResultManagerReturn => {
  const { formId } = options;
  const { setItem, getItem, removeItem } = useLocalStorage();

  const savePreviewResult = useCallback(
    (
      responses: FormResponses,
      scoreResult: FormScoreResult | null,
      scoringData?: FormScoringData,
    ) => {
      if (!formId) return;
      try {
        const key = getFormPreviewResultKey(formId);
        const result: FormPreviewResult = {
          responses,
          scoringData,
          scoreResult,
          submittedAt: new Date().toISOString(),
        };
        setItem(key, result);
        console.log("Resultado do preview salvo em localStorage");
      } catch (error) {
        console.error("Erro ao salvar resultado do preview:", error);
      }
    },
    [formId, setItem],
  );

  const loadPreviewResult = useCallback((): FormPreviewResult | null => {
    if (!formId) return null;
    try {
      const key = getFormPreviewResultKey(formId);
      const result = getItem<FormPreviewResult>(key);
      if (result) {
        console.log("Resultado do preview carregado:", new Date(result.submittedAt).toLocaleString());
      }
      return result;
    } catch (error) {
      console.error("Erro ao carregar resultado do preview:", error);
      return null;
    }
  }, [formId, getItem]);

  const clearPreviewResult = useCallback(() => {
    if (!formId) return;
    try {
      const key = getFormPreviewResultKey(formId);
      removeItem(key);
      console.log("Resultado do preview removido");
    } catch (error) {
      console.error("Erro ao limpar resultado do preview:", error);
    }
  }, [formId, removeItem]);

  return {
    savePreviewResult,
    loadPreviewResult,
    clearPreviewResult,
  };
};