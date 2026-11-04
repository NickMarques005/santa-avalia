import { ReactNode } from "react";

export interface EvaluationTimerContextValue {
  deadline: string | null;
  timeRemainingLabel: string | null; // "mm:ss" ou "hh:mm:ss"
  isExpired: boolean;
  /** A sessão do vínculo já terminou, mas o evento ainda não: a avaliação segue aberta, só que atrasada (`deadline` passa a ser o fim do evento). */
  isLate: boolean;
  /** < 5min restantes e ainda não expirado */
  isCritical: boolean;
}

export interface EvaluationTimerProviderProps {
  children: ReactNode;
}
