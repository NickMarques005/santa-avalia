import { ReactNode } from "react";

export interface CurrentEvaluationContextValue {
  currentEvaluationId: string | null;
  setCurrentEvaluation: (evaluationId: string) => void;
  clearCurrentEvaluation: () => void;
}

export interface CurrentEvaluationProviderProps {
  children: ReactNode;
}
