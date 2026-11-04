import { ReactNode } from "react";

export interface EvaluationLockContextValue {
  isLocked: boolean;
  lockReason: string | null;
  // Título curto do aviso (por causa) e o código do servidor que originou o bloqueio (`null` = não bloqueada).
  lockTitle: string | null;
  lockCode: string | null;
}

export interface EvaluationLockProviderProps {
  children: ReactNode;
}
