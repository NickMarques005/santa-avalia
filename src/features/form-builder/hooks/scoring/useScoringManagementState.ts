import { useState, useEffect, useCallback } from "react";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";

// Ações pendentes que serão executadas ao salvar
export type PendingAction = "distributeAll" | "normalizeWeights";

/**
 * Estado local das configurações de scoring para o painel flutuante.
 * Sincroniza com o estado global apenas ao abrir/salvar.
 */
export interface ScoringManagementLocalState {
  enabled: boolean;
  maxScore: number;
  autoDistribute: boolean;
  showPointsPreview: boolean;
  pendingActions: PendingAction[]; // Ações agendadas para execução
}

export interface UseScoringManagementStateReturn {
  // Estado local
  localState: ScoringManagementLocalState;

  // Flags de controle
  hasChanges: boolean;
  hasPendingActions: boolean;

  // Setters individuais
  setEnabled: (enabled: boolean) => void;
  setMaxScore: (maxScore: number) => void;
  setAutoDistribute: (autoDistribute: boolean) => void;
  setShowPointsPreview: (showPointsPreview: boolean) => void;

  // Ações pendentes
  addPendingAction: (action: PendingAction) => void;
  removePendingAction: (action: PendingAction) => void;
  clearPendingActions: () => void;

  // Operações
  resetToGlobal: () => void;
  canSave: () => boolean;
}

// Hook para gerenciar estado local do Scoring Management Panel.

export function useScoringManagementState(
  isOpen: boolean,
): UseScoringManagementStateReturn {
  const { isEnabled, config } = useBuilderScoring();

  // Estado local (cópia editável)
  const [localState, setLocalState] = useState<ScoringManagementLocalState>({
    enabled: isEnabled,
    maxScore: config.maxScore || 10,
    autoDistribute: config.autoDistribute,
    showPointsPreview: config.showPointsPreview,
    pendingActions: [],
  });

  // Sincroniza estado local com global ao abrir o painel
  useEffect(() => {
    if (isOpen) {
      setLocalState({
        enabled: isEnabled,
        maxScore: config.maxScore || 10,
        autoDistribute: config.autoDistribute,
        showPointsPreview: config.showPointsPreview,
        pendingActions: [], // Sempre reseta ações pendentes ao abrir
      });
    }
  }, [isOpen, isEnabled, config]);

  // Detecta mudanças comparando local vs global
  const hasConfigChanges =
    localState.enabled !== isEnabled ||
    localState.maxScore !== (config.maxScore || 10) ||
    localState.autoDistribute !== config.autoDistribute ||
    localState.showPointsPreview !== config.showPointsPreview;

  const hasPendingActions = localState.pendingActions.length > 0;
  const hasChanges = hasConfigChanges || hasPendingActions;

  // Setters individuais
  const setEnabled = useCallback((enabled: boolean) => {
    setLocalState((prev) => ({ ...prev, enabled }));
  }, []);

  const setMaxScore = useCallback((maxScore: number) => {
    if (maxScore > 0) {
      setLocalState((prev) => ({ ...prev, maxScore }));
    }
  }, []);

  const setAutoDistribute = useCallback((autoDistribute: boolean) => {
    setLocalState((prev) => ({ ...prev, autoDistribute }));
  }, []);

  const setShowPointsPreview = useCallback((showPointsPreview: boolean) => {
    setLocalState((prev) => ({ ...prev, showPointsPreview }));
  }, []);

  // Gerenciamento de ações pendentes
  const addPendingAction = useCallback((action: PendingAction) => {
    setLocalState((prev) => {
      // Evita duplicatas
      if (prev.pendingActions.includes(action)) {
        return prev;
      }
      return {
        ...prev,
        pendingActions: [...prev.pendingActions, action],
      };
    });
  }, []);

  const removePendingAction = useCallback((action: PendingAction) => {
    setLocalState((prev) => ({
      ...prev,
      pendingActions: prev.pendingActions.filter((a) => a !== action),
    }));
  }, []);

  const clearPendingActions = useCallback(() => {
    setLocalState((prev) => ({
      ...prev,
      pendingActions: [],
    }));
  }, []);

  // Reverte ao estado global (cancela mudanças)
  const resetToGlobal = useCallback(() => {
    setLocalState({
      enabled: isEnabled,
      maxScore: config.maxScore || 10,
      autoDistribute: config.autoDistribute,
      showPointsPreview: config.showPointsPreview,
      pendingActions: [],
    });
  }, [isEnabled, config]);

  // Valida se pode salvar
  const canSave = useCallback(() => {
    // Só pode salvar se houver mudanças e os dados forem válidos
    return hasChanges && localState.maxScore > 0;
  }, [hasChanges, localState.maxScore]);

  return {
    localState,
    hasChanges,
    hasPendingActions,
    setEnabled,
    setMaxScore,
    setAutoDistribute,
    setShowPointsPreview,
    addPendingAction,
    removePendingAction,
    clearPendingActions,
    resetToGlobal,
    canSave,
  };
}
