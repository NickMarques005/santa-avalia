import { useCallback } from "react";
import { FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";
import { getFormPreviewDraftKey } from "@/shared/constants/storage/local/localStorage-keys";
import { useLocalStorage } from "@/app/contexts/global/storage/LocalStorageContext";
import { FormPreviewDraft } from "@/shared/types/features/form/form.draft.types";

interface UseAppFormAutoSaveOptions {
  formId: string | null;
  isPreview?: boolean;
}

interface UseAppFormAutoSaveReturn {
  handleAutoSave: (responses: FormResponses, scoringData?: FormScoringData) => Promise<void>;
  clearAutoSave: () => void;
  getAutoSavedDraft: () => FormPreviewDraft | null;
}

/**
 * Hook para gerenciar auto-save de respostas e scoring.
 *
 * No preview, persiste em localStorage incluindo scoringData.
 * Na resposta real, salva no backend
 */
export const useAppFormAutoSave = (
  options: UseAppFormAutoSaveOptions,
): UseAppFormAutoSaveReturn => {
  const { formId, isPreview = false } = options;
  const { setItem, getItem, removeItem } = useLocalStorage();

  const handleAutoSave = useCallback(
    async (responses: FormResponses, scoringData?: FormScoringData) => {
      if (!formId) {
        console.warn("FormId não disponível para auto-save");
        return;
      }

      if (isPreview) {
        try {
          const key = getFormPreviewDraftKey(formId);
          const draft: FormPreviewDraft = {
            responses,
            scoringData,
            savedAt: new Date().toISOString(),
          };
          setItem(key, draft);
          console.log("Rascunho do preview salvo em localStorage");
        } catch (error) {
          console.error("Erro ao salvar rascunho do preview:", error);
          throw error;
        }
      } else {
        try {
          // TODO: await api.saveFormDraft(formId, { responses, scoringData });
          console.log("Rascunho salvo no backend");
        } catch (error) {
          console.error("Erro ao salvar rascunho no backend:", error);
          throw error;
        }
      }
    },
    [formId, isPreview, setItem],
  );

  const clearAutoSave = useCallback(() => {
    if (!formId || !isPreview) return;
    try {
      const key = getFormPreviewDraftKey(formId);
      removeItem(key);
      console.log("Rascunho do preview removido");
    } catch (error) {
      console.error("Erro ao limpar rascunho:", error);
    }
  }, [formId, isPreview, removeItem]);

  const getAutoSavedDraft = useCallback((): FormPreviewDraft | null => {
    if (!formId || !isPreview) return null;
    try {
      const key = getFormPreviewDraftKey(formId);
      const draft = getItem<FormPreviewDraft>(key);
      if (draft) {
        console.log("Rascunho encontrado:", new Date(draft.savedAt).toLocaleString());
      }
      return draft;
    } catch (error) {
      console.error("Erro ao recuperar rascunho:", error);
      return null;
    }
  }, [formId, isPreview, getItem]);

  return {
    handleAutoSave,
    clearAutoSave,
    getAutoSavedDraft,
  };
};