import React from "react";
import { EvaluationAnsweringProviderGroupProps } from "./types";
import { EvaluationDataProvider } from "../EvaluationDataContext";
import { EvaluationLockProvider } from "../EvaluationLockContext";
import { EvaluationTimerProvider } from "../EvaluationTimerContext";

/**
 * EvaluationAnsweringProviderGroup
 *
 * Monta a árvore de providers "de cima" da experiência de responder uma
 * avaliação — dados da avaliação, bloqueio e timer. Fica por fora de
 * ResponseFormProviderGroup (que continua cuidando de responses/scoring/
 * paginação/autosave/submit do formulário em si, montado com
 * isPreview={false}); só a camada de cima muda entre preview e avaliação
 * real (RDN-4 §2.1.1).
 */
export const EvaluationAnsweringProviderGroup: React.FC<EvaluationAnsweringProviderGroupProps> = ({
  evaluationId,
  children,
}) => {
  return (
    /* 1. Bundle da avaliação (evaluation + form + evento + projeto + sessão + equipe/avaliadores) */
    <EvaluationDataProvider evaluationId={evaluationId}>
      {/* 2. Estado de bloqueio — consome o bundle acima */}
      <EvaluationLockProvider>
        {/* 3. Timer de tempo restante — consome o bundle acima */}
        <EvaluationTimerProvider>
          {children}
        </EvaluationTimerProvider>
      </EvaluationLockProvider>
    </EvaluationDataProvider>
  );
};

EvaluationAnsweringProviderGroup.displayName = "EvaluationAnsweringProviderGroup";
