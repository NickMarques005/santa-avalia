import { useState, useCallback } from "react";
import { FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";
import { useAppFormAutoSave } from "@/shared/hooks/app-form/useAppFormAutoSave";

interface UsePreviewAutoSaveManagerOptions {
  formId: string | null;
  onMarkAsSaved?: () => void;
}

interface UsePreviewAutoSaveManagerReturn {
  /** Respostas restauradas do rascunho */
  initialResponses: FormResponses;
  /** Dados de scoring restaurados do rascunho */
  initialScoringData: FormScoringData;
  isPreviewDirty: boolean;
  handleAutoSave: (responses: FormResponses, scoringData?: FormScoringData) => Promise<void>;
  clearAutoSave: () => void;
  markPreviewAsSaved: () => void;
  markPreviewAsDirty: () => void;
}

export const usePreviewAutoSaveManager = (
  options: UsePreviewAutoSaveManagerOptions,
): UsePreviewAutoSaveManagerReturn => {
  const { formId, onMarkAsSaved } = options;

  const {
    handleAutoSave: baseHandleAutoSave,
    clearAutoSave: baseClearAutoSave,
    getAutoSavedDraft,
  } = useAppFormAutoSave({ formId, isPreview: true });

  const [initialResponses] = useState<FormResponses>(() => {
    const draft = getAutoSavedDraft();
    if (draft?.responses && Object.keys(draft.responses).length > 0) {
      console.log("Carregando respostas do rascunho salvo...");
      return draft.responses;
    }
    return {};
  });

  const [initialScoringData] = useState<FormScoringData>(() => {
    const draft = getAutoSavedDraft();
    if (draft?.scoringData && Object.keys(draft.scoringData).length > 0) {
      console.log("Carregando scoring do rascunho salvo...");
      return draft.scoringData;
    }
    return {};
  });

  const [isPreviewDirty, setIsPreviewDirty] = useState(
    () =>
      Object.keys(initialResponses).length > 0 ||
      Object.keys(initialScoringData).length > 0
  );

  const handleAutoSave = useCallback(
    async (responses: FormResponses, scoringData?: FormScoringData) => {
      await baseHandleAutoSave(responses, scoringData);
      setIsPreviewDirty(true);
    },
    [baseHandleAutoSave],
  );

  const clearAutoSave = useCallback(() => {
    baseClearAutoSave();
    setIsPreviewDirty(false);
    onMarkAsSaved?.();
  }, [baseClearAutoSave, onMarkAsSaved]);

  const markPreviewAsSaved = useCallback(() => {
    setIsPreviewDirty(false);
    onMarkAsSaved?.();
  }, [onMarkAsSaved]);

  const markPreviewAsDirty = useCallback(() => {
    setIsPreviewDirty(true);
  }, []);

  return {
    initialResponses,
    initialScoringData,
    isPreviewDirty,
    handleAutoSave,
    clearAutoSave,
    markPreviewAsSaved,
    markPreviewAsDirty,
  };
};