import { ProgressUpdateCallback } from "@/shared/types/components/progress-bar.types";
import React from "react";

export interface AppLoadingContextValue {
  isLoading: boolean;
  message?: string;
  progress?: number;
  showProgress?: boolean;
  showLoading: (options?: ShowLoadingOptions) => void;
  hideLoading: () => void;
  updateMessage: (message: string) => void;
  updateProgress: (progress: number, message?: string) => void;
}

export interface ShowLoadingOptions {
  message?: string;
  loadingContent?: React.ReactNode;
  preventInteraction?: boolean;
  timeout?: number;
  
  // Novos campos para progresso
  showProgress?: boolean;
  progressConfig?: {
    animated?: boolean;
    showPercentage?: boolean;
  };
  onProgressUpdate?: ProgressUpdateCallback;
}

export interface AppLoadingProviderProps {
  children: React.ReactNode;

  // Configurações padrão
  defaultPreventInteraction?: boolean;
  defaultTimeout?: number; // Timeout padrão em ms (ex: 30000 = 30s)
}
