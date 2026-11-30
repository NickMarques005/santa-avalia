import type { EvaluationTimer } from "@/features/evaluations/types/evaluationTimer.types";
import type { EventLiveDashboardStats } from "./event.live.types";
import type { EventPendingEvaluationsSummary } from "./event.lifecycle.types";
import type { LiveEvaluationSummary } from "./event.live.evaluation.types";

// Payload do socket `event:progress` (room event:{id}) — snapshot AGREGADO do andamento das avaliações,
// coalescido pelo backend (no máx. 1 a cada 2 s por evento). Sempre snapshot: o cliente substitui o que tem.
// Sem `perEvaluator`: a room é aberta a qualquer membro, então quem tem pendência não viaja aqui.
export interface EventProgressSocketPayload {
  eventId: string;
  dashboard: EventLiveDashboardStats;
  pendingEvaluations: Omit<EventPendingEvaluationsSummary, "perEvaluator">;
  // ISO do instante do cálculo — payload mais antigo que o já aplicado é descartado.
  at: string;
}

// `data` do `event:update` com `resourceType: "evaluation"` (Fase 3a-1): só andamento — nunca respostas,
// comentário ou nota. Em ações em lote (no_show) pode vir uma lista.
export interface EvaluationProgressSocketSummary {
  evaluationId: string;
  evaluatorId: string;
  projectId: string;
  formAssignmentId: string;
  status: LiveEvaluationSummary["status"];
  // Quantas perguntas já têm resposta (o total vem do formulário).
  answeredCount: number;
  locked: boolean;
  startedLate?: boolean;
  discarded?: boolean;
  // Cronômetro do avaliador ("Tempo por avaliação"), já calculado no envio.
  timer?: EvaluationTimer | null;
  updatedAt: string | null;
}
