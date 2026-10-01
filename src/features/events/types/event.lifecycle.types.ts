// Ciclo de vida manual do evento (Fase 2/3) — espelha `EventLifecycleInfo` do backend
// (`GET /events/:id/lifecycle`; no live vem em `EventLiveData.lifecycle`, só para quem gerencia).

export interface EventLifecycleActions {
  canStart: boolean;
  canComplete: boolean;
  canExtend: boolean;
  canCancel: boolean;
}

// Avaliações ainda abertas (sem nota enviada) — o que encerrar/cancelar agora anula.
export interface EventPendingEvaluationsSummary {
  total: number;
  byStatus: Record<"scheduled" | "available" | "in_progress" | "paused", number>;
  // Quantos avaliadores distintos ainda têm algo pendente.
  evaluators: number;
  perEvaluator: { evaluatorId: string; pending: number }[];
}

export interface EventLifecycleExtension {
  previousEndAt: string;
  newEndAt: string;
  reason: string;
  at: string;
}

export interface EventLifecycleTransitionError {
  kind: "start" | "complete";
  message: string;
  at: string;
  attempts: number;
}

export interface EventLifecycleInfo {
  status: string | null;
  isPublished: boolean;
  isArchived: boolean;
  // Fuso em que as datas do evento devem ser exibidas (ex.: America/Sao_Paulo).
  timezone: string;
  // Início/fim que valem para agendar (o fim já considera a prorrogação).
  scheduledStartAt: string | null;
  scheduledEndAt: string | null;
  // Fim do período, sem prorrogação.
  originalEndAt: string | null;
  extendedEndAt: string | null;
  actualStartAt: string | null;
  actualEndAt: string | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  lastExtension: EventLifecycleExtension | null;
  lastTransitionError: EventLifecycleTransitionError | null;
  jobsSyncedAt: string | null;
  // O que dá para fazer AGORA (só estado — a permissão é `permissions.canManageLifecycle`).
  actions: EventLifecycleActions;
  pendingEvaluations: EventPendingEvaluationsSummary;
}
