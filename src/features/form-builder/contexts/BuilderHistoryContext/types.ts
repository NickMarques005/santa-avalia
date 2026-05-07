export interface BuilderHistoryContextValue {
  // Navegação
  handleUndo: () => void;
  handleRedo: () => void;

  // Estados
  canUndo: boolean;
  canRedo: boolean;
  historySize: { past: number; future: number };

  // Recording control
  isRecording: boolean;
  isPaused: boolean;
  startRecording: () => void;
  stopRecording: () => void;
  pauseRecording: () => void;
  resumeRecording: () => void;

  // Gerenciamento
  clearHistory: () => void;
  clearFuture: () => void;

  // Checkpoints
  createCheckpoint: () => string;
  restoreCheckpoint: (checkpointId: string) => void;
}

export interface BuilderHistoryProviderProps {
  children: React.ReactNode;
}
