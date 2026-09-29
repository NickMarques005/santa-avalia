import { ReactNode } from "react";

export interface EvaluationLockContextValue {
  isLocked: boolean;
  lockReason: string | null;
}

export interface EvaluationLockProviderProps {
  children: ReactNode;
}
