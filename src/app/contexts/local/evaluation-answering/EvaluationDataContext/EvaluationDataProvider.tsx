import React, { useEffect, useMemo } from "react";
import { EvaluationDataContext } from "./EvaluationDataContext";
import { EvaluationDataProviderProps } from "./types";
import { useQueryClient } from "@tanstack/react-query";
import { useGetEvaluationDetail } from "@/features/evaluations/services/useGetEvaluationDetail.api";
import { evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";
import { forgetEvaluationAnswers } from "@/features/evaluations/services/evaluationAnswerSync";
import { useCurrentEvaluation } from "@/app/contexts/global/app/evaluation/CurrentEvaluationContext";

/**
 * Busca o bundle completo da avaliação (evaluation + form + evento +
 * projeto + form assignment + sessão + equipe + avaliadores) e anuncia pro
 * registro global (CurrentEvaluationContext) qual avaliação está sendo
 * respondida agora, enquanto a página estiver montada.
 */
export const EvaluationDataProvider: React.FC<EvaluationDataProviderProps> = ({
  evaluationId,
  children,
}) => {
  const queryClient = useQueryClient();
  const { data, isLoading, error, refetch } = useGetEvaluationDetail(evaluationId);
  const { setCurrentEvaluation, clearCurrentEvaluation } = useCurrentEvaluation();

  useEffect(() => {
    setCurrentEvaluation(evaluationId);
    return () => {
      clearCurrentEvaluation();
      // As respostas do cache não acompanham os autosaves — ao sair, descarta o bundle (e o que se sabe do servidor)
      // para a próxima abertura buscar o estado real em vez de mostrar respostas antigas.
      forgetEvaluationAnswers(evaluationId);
      queryClient.removeQueries({ queryKey: [...evaluationDetailKey(evaluationId)] });
    };
  }, [evaluationId, setCurrentEvaluation, clearCurrentEvaluation, queryClient]);

  // Memoizado pra não recriar o value a cada render deste provider — sem
  // isso, todo consumidor (inclusive MakeEvaluationContent, que monta o
  // callback de autosave a partir do bundle) re-renderiza mesmo quando
  // bundle/isLoading/error/refetch não mudaram de verdade.
  const value = useMemo(
    () => ({ bundle: data, isLoading, error, refetch }),
    [data, isLoading, error, refetch],
  );

  return (
    <EvaluationDataContext.Provider value={value}>
      {children}
    </EvaluationDataContext.Provider>
  );
};

EvaluationDataProvider.displayName = "EvaluationDataProvider";
