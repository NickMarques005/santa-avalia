import React, { useMemo } from "react";
import { EvaluationLockContext } from "./EvaluationLockContext";
import { EvaluationLockProviderProps } from "./types";
import { useEvaluationData } from "../EvaluationDataContext";

/**
 * Deriva o estado de bloqueio de edição a partir de evaluation.lockedAt/status
 * (consome EvaluationDataContext). Quando travado, a página mostra um
 * InfoMessage bloqueando a edição — nunca um erro genérico.
 */
export const EvaluationLockProvider: React.FC<EvaluationLockProviderProps> = ({ children }) => {
  const { bundle } = useEvaluationData();

  const { isLocked, lockReason } = useMemo(() => {
    const evaluation = bundle?.evaluation;
    if (!evaluation) return { isLocked: false, lockReason: null };

    if (evaluation.lockedAt) {
      return {
        isLocked: true,
        lockReason: "Esta avaliação foi bloqueada pelo organizador e não pode ser editada no momento.",
      };
    }
    if (evaluation.status === "no_show") {
      return {
        isLocked: true,
        lockReason: 'Este projeto foi marcado como "não compareceu" — a avaliação não pode ser respondida.',
      };
    }
    if (evaluation.status === "completed") {
      return {
        isLocked: true,
        lockReason: "Esta avaliação já foi finalizada e não pode mais ser editada.",
      };
    }
    return { isLocked: false, lockReason: null };
  }, [bundle]);

  return (
    <EvaluationLockContext.Provider value={{ isLocked, lockReason }}>
      {children}
    </EvaluationLockContext.Provider>
  );
};

EvaluationLockProvider.displayName = "EvaluationLockProvider";
