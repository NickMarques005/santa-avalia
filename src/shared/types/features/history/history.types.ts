/// Ação genérica de histórico
/// Cada feature define suas próprias ações específicas
export interface HistoryAction<TType = string, TPayload = unknown> {
  type: TType;
  description?: string;
  timestamp: number;
  payload?: TPayload;
}

/**
 * Estado genérico de snapshot de histórico
 * TSnapshot: tipo do snapshot completo da funcionalidade
 * TSelection: tipo do snapshot de seleção (opcional)
 */
export interface HistoryState<TSnapshot, TSelection = unknown> {
  id: string;
  timestamp: number;
  action: HistoryAction;
  snapshot: TSnapshot;
  selectionSnapshot: TSelection | null;
}

// Constantes default do histórico
export const MAX_HISTORY_SIZE = 50;
export const DEFAULT_GROUPING_DELAY = 500;
export const ENABLE_SELECTION_BY_DEFAULT = true;
export const ENABLE_GROUPING_BY_DEFAULT = false;

/**
 * Configuração de histórico
 */
export interface HistoryConfig {
  maxSize: number; // Máximo de estados no histórico
  enableSelection: boolean; // Se deve preservar seleção
  enableGrouping: boolean; // Se deve agrupar ações rápidas
  groupingDelay: number; // Delay para agrupar ações (ms)
}

// Slice genérico de histórico
export interface HistorySlice<TSnapshot, TSelection = unknown> {
  past: HistoryState<TSnapshot, TSelection>[];
  future: HistoryState<TSnapshot, TSelection>[];
  currentCheckpoint: string | null;
  isRecording: boolean;
  isPaused: boolean;
  config: HistoryConfig;
}

// Actions genéricas de histórico
export interface HistoryActions<TSnapshot, TSelection = unknown> {
  // Recording
  recordState: (
    action: HistoryAction,
    snapshot: TSnapshot,
    selection?: TSelection
  ) => void;
  startRecording: () => void;
  stopRecording: () => void;
  pauseRecording: () => void;
  resumeRecording: () => void;

  // Navigação
  undo: () => void;
  redo: () => void;

  // Queries
  canUndo: () => boolean;
  canRedo: () => boolean;
  getHistorySize: () => { past: number; future: number };

  // Gerenciamento
  clearHistory: () => void;
  clearFuture: () => void;

  // Checkpoints
  createCheckpoint: () => string;
  restoreCheckpoint: (checkpointId: string) => void;

  // Config
  updateConfig: (config: Partial<HistoryConfig>) => void;
}

// Configuração Default
export const DEFAULT_HISTORY_CONFIG: HistoryConfig = {
  maxSize: 50,
  enableSelection: true,
  enableGrouping: false,
  groupingDelay: 500,
};

// Helper para criar ID único do histórico
export const createHistoryId = (): string => {
  return `hist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Helper para verificar se duas ações podem ser agrupadas
export const canGroupActions = (
  action1: HistoryAction,
  action2: HistoryAction,
  delay: number
): boolean => {
  if (action1.type !== action2.type) return false;
  if (action2.timestamp - action1.timestamp > delay) return false;
  return true;
};
