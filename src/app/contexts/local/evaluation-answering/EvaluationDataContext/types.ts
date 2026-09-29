import { ReactNode } from "react";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

export interface EvaluationDataContextValue {
  bundle: EvaluationDetailBundle | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export interface EvaluationDataProviderProps {
  evaluationId: string;
  children: ReactNode;
}
