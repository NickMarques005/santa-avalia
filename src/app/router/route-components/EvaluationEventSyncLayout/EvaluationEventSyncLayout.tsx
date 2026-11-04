import React from "react";
import { Outlet, useParams } from "react-router-dom";
import { EvaluationEventSyncProvider } from "@/app/contexts/local/evaluation-answering/EvaluationEventSyncContext";

/**
 * Layout das rotas em que o usuário avalia de verdade (responder, ver e resultados): mantém a presença no evento
 * em andamento e a reação ao ciclo de vida montadas ao navegar entre elas. A visão geral das avaliações fica de fora.
 */
const EvaluationEventSyncLayout: React.FC = () => {
  const { evaluationId } = useParams<{ evaluationId: string }>();

  return (
    <EvaluationEventSyncProvider evaluationId={evaluationId}>
      <Outlet />
    </EvaluationEventSyncProvider>
  );
};

export default EvaluationEventSyncLayout;
