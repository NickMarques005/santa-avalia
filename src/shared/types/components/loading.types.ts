import { Dispatch, SetStateAction } from 'react';

export type LoadingState = boolean;

export type SetLoading = Dispatch<SetStateAction<LoadingState>>;

export interface LoadingStructure {
    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface AppLoadingState {
  isLoading: boolean;
  message?: string;
  loadingContent?: React.ReactNode;
  preventInteraction: boolean;
  timeout: number;

  // Estado de progresso
  progress?: number; // 0-100
  showProgress?: boolean;
  progressConfig?: {
    animated?: boolean;
    showPercentage?: boolean;
  };
}