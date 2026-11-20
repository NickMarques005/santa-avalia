import { useCallback } from "react";
import { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import { getFormPreviewDraftKey } from "@/shared/constants/storage/local/localStorage-keys";
import { useLocalStorage } from "@/app/contexts/global/storage/LocalStorageContext";
import { FormPreviewDraft } from "@/features/form/types/form.draft.types";

interface UseAppFormAutoSaveOptions {
  formId: string | null;
}

interface UseAppFormAutoSaveReturn {
  handleAutoSave: (responses: FormResponses, scoringData?: FormScoringData) => Promise<void>;
  clearAutoSave: () => void;
  getAutoSavedDraft: () => FormPreviewDraft | null;
}

/**
 * Rascunho do preview do formulário (localStorage, com scoringData). A resposta real é
 * salva pelo autosave da avaliação, não por aqui.
 */
export const useAppFormAutoSave = (
  options: UseAppFormAutoSaveOptions,
): UseAppFormAutoSaveReturn => {
  const { formId } = options;
  const { setItem, getItem, removeItem } = useLocalStorage();

  const handleAutoSave = useCallback(
    async (responses: FormResponses, scoringData?: FormScoringData) => {
      if (!formId) {
        console.warn("FormId não disponível para auto-save");
        return;
      }

      try {
        const key = getFormPreviewDraftKey(formId);
        const draft: FormPreviewDraft = {
          responses,
          scoringData,
          savedAt: new Date().toISOString(),
        };
        setItem(key, draft);
      } catch (error) {
        console.error("Erro ao salvar rascunho do preview:", error);
        throw error;
      }
    },
    [formId, setItem],
  );

  const clearAutoSave = useCallback(() => {
    if (!formId) return;
    try {
      const key = getFormPreviewDraftKey(formId);
      removeItem(key);
    } catch (error) {
      console.error("Erro ao limpar rascunho:", error);
    }
  }, [formId, removeItem]);

  const getAutoSavedDraft = useCallback((): FormPreviewDraft | null => {
    if (!formId) return null;
    try {
      const key = getFormPreviewDraftKey(formId);
      const draft = getItem<FormPreviewDraft>(key);
      return draft;
    } catch (error) {
      console.error("Erro ao recuperar rascunho:", error);
      return null;
    }
  }, [formId, getItem]);

  return {
    handleAutoSave,
    clearAutoSave,
    getAutoSavedDraft,
  };
};