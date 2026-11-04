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
  byStatus: Record<"scheduled" | "available" | "in_progress", number>;
  // Quantos avaliadores distintos ainda têm algo pendente.
  evaluators: number;
  perEvaluator: { evaluatorId: string; pending: number }[];
}

// `GET /events/:id/close-preview` (Fase 5) — o que acontece se o organizador encerrar AGORA. Só informa: o servidor não
// bloqueia o encerramento por nada daqui (a única confirmação exigida é `acknowledgePending`).
export interface EventClosePreview {
  // Dá para encerrar agora (só estado do evento).
  canComplete: boolean;
  // O fim agendado ainda está no futuro — encerrar agora é "antes do previsto".
  early: boolean;
  scheduledEndAt: string | null;
  pendingEvaluations: EventPendingEvaluationsSummary;
  projects: {
    // Projetos publicados do evento.
    total: number;
    // Sem nenhuma avaliação válida (concluída, com nota, não descartada): ficam sem nota e fora do ranking.
    withoutGrade: number;
  };
  // Algum projeto terá nota. `false` ⇒ o evento fecha SEM ranking.
  rankingExpected: boolean;
  // Formulários publicados do evento que serão encerrados junto com ele.
  formsToClose: number;
  // Relatórios `on_event_complete` cadastrados — disparam logo após o resultado ser congelado.
  onCompleteReports: number;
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
  // Resultados congelados no encerramento (Fase 5) — sem isso não dá para publicar (evento encerrado antes da Fase 5).
  rankFrozenAt: string | null;
  // Resultados liberados ao público/participantes (Fase 6); `null` = não publicados.
  resultsPublishedAt: string | null;
  lastExtension: EventLifecycleExtension | null;
  lastTransitionError: EventLifecycleTransitionError | null;
  jobsSyncedAt: string | null;
  // O que dá para fazer AGORA (só estado — a permissão é `permissions.canManageLifecycle`).
  actions: EventLifecycleActions;
  pendingEvaluations: EventPendingEvaluationsSummary;
}
