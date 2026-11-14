import { ReactNode } from "react";

export interface EvaluationLockContextValue {
  isLocked: boolean;
  lockReason: string | null;
  // Título curto do aviso (por causa) e o código do servidor que originou o bloqueio (`null` = não bloqueada).
  lockTitle: string | null;
  lockCode: string | null;
  // Revisão de avaliação enviada (só apresentação, `bundle.revision`): enquanto revisa, a tela fica editável, sem
  // autosave — só o novo envio grava. Fora da apresentação, `canRevise` é sempre false.
  canRevise: boolean;
  isRevising: boolean;
  startRevision: () => void;
  cancelRevision: () => void;
}

export interface EvaluationLockProviderProps {
  children: ReactNode;
}
