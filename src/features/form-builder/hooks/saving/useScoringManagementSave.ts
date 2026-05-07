import React, { useCallback } from "react";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import { ScoringManagementLocalState } from "../scoring/useScoringManagementState";

export interface UseScoringManagementSaveOptions {
  onBeforeSave?: () => boolean | Promise<boolean>;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  backendSave?: (state: ScoringManagementLocalState) => Promise<void>;
}

export interface UseScoringManagementSaveReturn {
  saveChanges: (localState: ScoringManagementLocalState) => Promise<void>;
  isSaving: boolean;
  saveError: Error | null;
}

// Hook para gerenciar o salvamento de configurações de scoring.
export function useScoringManagementSave(
  options: UseScoringManagementSaveOptions = {}
): UseScoringManagementSaveReturn {
  const {
    enableScoring,
    disableScoring,
    setScoringMaxScore,
    updateConfig,
    distributeWeightsEqually,
    normalizeSectionWeights,
  } = useBuilderScoring();

  const [isSaving, setIsSaving] = React.useState(false);
  const [saveError, setSaveError] = React.useState<Error | null>(null);

  const saveChanges = useCallback(
    async (localState: ScoringManagementLocalState) => {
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
          await options.backendSave(localState);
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
    [options, enableScoring, disableScoring, setScoringMaxScore, updateConfig, distributeWeightsEqually, normalizeSectionWeights]
  );

  /**
   * Aplica as mudanças locais no estado global (Zustand)
   */
  async function saveFrontendChanges(
    localState: ScoringManagementLocalState
  ): Promise<void> {
    // 1. Habilita/desabilita scoring
    if (localState.enabled) {
      enableScoring(localState.maxScore);
    } else {
      disableScoring();
    }

    // 2. Atualiza maxScore se já estava habilitado
    if (localState.enabled) {
      setScoringMaxScore(localState.maxScore);
    }

    // 3. Atualiza config interno
    updateConfig({
      autoDistribute: localState.autoDistribute,
      showPointsPreview: localState.showPointsPreview,
    });

    // 4. Se autoDistribute foi ativado, distribui pesos
    if (localState.autoDistribute) {
      distributeWeightsEqually();
    }

    // 5. Executa ações pendentes na ordem correta
    if (localState.pendingActions.length > 0) {
      for (const action of localState.pendingActions) {
        switch (action) {
          case "distributeAll":
            distributeWeightsEqually();
            break;
          case "normalizeWeights":
            normalizeSectionWeights();
            break;
          default:
            console.warn(`Ação desconhecida: ${action}`);
        }
      }
    }

    // Simula delay de rede (remover em produção)
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  return {
    saveChanges,
    isSaving,
    saveError,
  };
}