import { ReactNode } from "react";

export interface EvaluationTimerContextValue {
  deadline: string | null;
  timeRemainingLabel: string | null; // "mm:ss" ou "hh:mm:ss"
  isExpired: boolean;
  /** < 5min restantes e ainda não expirado */
  isCritical: boolean;
}

export interface EvaluationTimerProviderProps {
  children: ReactNode;
}
