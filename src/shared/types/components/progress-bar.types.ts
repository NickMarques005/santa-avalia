// Tipos para simulação de progresso
export interface ProgressSimulationConfig {
  duration: number;
  steps?: number;
  easing?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
  onUpdate: (progress: number) => void;
  onComplete?: () => void;
}

// Tipos para progresso real
export interface RealProgressConfig {
  totalSteps: number;
  stepMessages?: Record<number, string>;
  onUpdate: (progress: number, message?: string) => void;
}

// Tipos de progresso
export interface LoadingProgressState {
  progress: number; // 0-100
  message?: string;
  step?: string;
}

export type ProgressUpdateCallback = (state: LoadingProgressState) => void;

// Configuração de progresso
export interface ProgressConfig {
  animated?: boolean;
  showPercentage?: boolean;
}
