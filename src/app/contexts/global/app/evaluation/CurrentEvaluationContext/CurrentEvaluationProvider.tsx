import React, { useCallback, useState } from "react";
import { CurrentEvaluationContext } from "./CurrentEvaluationContext";
import { CurrentEvaluationProviderProps } from "./types";

/**
 * Registro leve de "qual avaliação está sendo respondida agora" — ponto de
 * extensão futuro pra sync via socket (kind: "evaluation", RDN-4 §0), ainda
 * não implementado. A página de avaliação (EvaluationDataProvider, em
 * app/contexts/local/evaluation-answering) anuncia/limpa isso no
 * mount/unmount.
 */
export const CurrentEvaluationProvider: React.FC<CurrentEvaluationProviderProps> = ({ children }) => {
  const [currentEvaluationId, setCurrentEvaluationId] = useState<string | null>(null);

  const setCurrentEvaluation = useCallback((evaluationId: string) => {
    setCurrentEvaluationId(evaluationId);
  }, []);

  const clearCurrentEvaluation = useCallback(() => {
    setCurrentEvaluationId(null);
  }, []);

  return (
    <CurrentEvaluationContext.Provider
      value={{ currentEvaluationId, setCurrentEvaluation, clearCurrentEvaluation }}
    >
      {children}
    </CurrentEvaluationContext.Provider>
  );
};

CurrentEvaluationProvider.displayName = "CurrentEvaluationProvider";
