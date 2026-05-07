import React, { useCallback } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import { RubricEditorLocalState } from "../scoring/useRubricEditorState";

export interface UseRubricEditorSaveOptions {
  sectionId: string;
  questionId: string;
  onBeforeSave?: () => boolean | Promise<boolean>;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  backendSave?: (
    sectionId: string,
    questionId: string,
    state: RubricEditorLocalState,
  ) => Promise<void>;
}

export interface UseRubricEditorSaveReturn {
  saveChanges: (localState: RubricEditorLocalState) => Promise<void>;
  isSaving: boolean;
  saveError: Error | null;
}

// Hook para gerenciar o salvamento de alterações da rubrica.
export function useRubricEditorSave(
  options: UseRubricEditorSaveOptions,
): UseRubricEditorSaveReturn {
  const { sectionId, questionId } = options;

  const { enableQuestionRubric, disableQuestionRubric } = useBuilderScoring();
  const updateQuestionRubric = useFormBuilderStore(
    (state) => state.updateQuestionRubric,
  );

  const [isSaving, setIsSaving] = React.useState(false);
  const [saveError, setSaveError] = React.useState<Error | null>(null);

  const saveChanges = useCallback(
    async (localState: RubricEditorLocalState) => {
      try {
        setIsSaving(true);
        setSaveError(null);

        // 1. Validação antes de salvar
        if (options.onBeforeSave) {
          const canProceed = await options.onBeforeSave();
          if (!canProceed) {
            setIsSaving(false);
            return;
          }
        }

        // 2. Aplica mudanças no estado local (frontend)
        await saveFrontendChanges(localState);

        // 3. Persiste no backend (se configurado)
        if (options.backendSave) {
          await options.backendSave(sectionId, questionId, localState);
        }

        // 4. Callback de sucesso
        options.onSuccess?.();
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        setSaveError(err);
        options.onError?.(err);
      } finally {
        setIsSaving(false);
      }
    },
    [options, sectionId, questionId],
  );

  /**
   * Aplica as mudanças locais no estado global.
   */
  async function saveFrontendChanges(
    localState: RubricEditorLocalState,
  ): Promise<void> {
    // Caso 1: Rubrica desabilitada - limpa tudo
    if (!localState.enabled) {
      disableQuestionRubric(sectionId, questionId);
      return;
    }

    // Caso 2: Rubrica habilitada - habilita primeiro (se ainda não estava)
    enableQuestionRubric(sectionId, questionId);

    // Caso 3: Atualiza rubrica INTEIRA com os dados do estado local
    // Isso substitui levels, requireJustification, tudo de uma vez
    updateQuestionRubric(sectionId, questionId, {
      enabled: true,
      requireJustification: localState.requireJustification,
      levels: localState.levels.map((level, index) => ({
        ...level,
        order: index, // Garante que order está correto
      })),
    });

    // Simula delay de rede (remover em produção)
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  return {
    saveChanges,
    isSaving,
    saveError,
  };
}
