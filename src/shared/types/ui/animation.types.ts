import { ProgressConfig, ProgressUpdateCallback } from "../components/progress-bar.types";

// Tipos base para Lottie
export interface LottieAnimationMeta {
  data: unknown;
  defaultWidth: number;
  defaultHeight: number;
  loop: boolean;
  description: string;
}

export interface LottieComponentConfig {
  animationData: object;
  width: number;
  height: number;
  loop: boolean;
}

// Configuração de animação completa (usado no registry)
export interface AnimationConfig extends LottieAnimationMeta {
  message?: string;
  timeout?: number;
  showProgress?: boolean;
  progressConfig?: ProgressConfig;
}

// Configuração de loading (retornado pelos helpers)
export interface LoadingConfig {
  message?: string;
  timeout?: number;
  lottieConfig: LottieComponentConfig;
  showProgress?: boolean;
  progressConfig?: ProgressConfig;
}

// Overrides para customização
export interface LottieConfigOverrides {
  width?: number;
  height?: number;
  loop?: boolean;
}

export interface LoadingConfigOverrides {
  message?: string;
  timeout?: number;
  width?: number;
  height?: number;
  showProgress?: boolean;
  progressConfig?: ProgressConfig;
}

// Tipos para o provider de loading
export interface ShowLoadingOptions {
  message?: string;
  loadingContent?: React.ReactNode;
  preventInteraction?: boolean;
  timeout?: number;
  showProgress?: boolean;
  progressConfig?: ProgressConfig;
  onProgressUpdate?: ProgressUpdateCallback;
}


// Animação pesada carregada sob demanda (import dinâmico → chunk próprio, fora do bundle principal).
export interface LazyLottieAnimationMeta extends Omit<LottieAnimationMeta, "data"> {
  load: () => Promise<{ default: unknown }>;
}
