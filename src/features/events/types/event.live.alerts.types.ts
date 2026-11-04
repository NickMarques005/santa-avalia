// Alertas do painel do live (`GET /events/:id/live/alerts`, só para quem gerencia) — espelha
// `eventLiveAlerts.dto.ts` do backend. Calculados na leitura: o relógio e a presença são as fontes.

export type LiveAlertSeverity = "critical" | "warning";

export type LiveAlertKind =
  | "lifecycle_error"
  | "session_without_evaluator"
  | "open_assignment_unclaimed"
  | "evaluator_absent"
  | "evaluations_overdue"
  | "schedule_outside_window";

interface LiveAlertBase<K extends LiveAlertKind, S extends LiveAlertSeverity, D> {
  // Estável entre leituras (mesma condição = mesmo id) — chave de lista e de "dispensado".
  id: string;
  kind: K;
  severity: S;
  // Texto pronto em pt-BR; os dados estruturados vão em `data` para montar ações/links.
  message: string;
  data: D;
}

export type LifecycleErrorAlert = LiveAlertBase<
  "lifecycle_error",
  "critical",
  { transition: "start" | "complete"; message: string; at: string; attempts: number }
>;

export type SessionWithoutEvaluatorAlert = LiveAlertBase<
  "session_without_evaluator",
  LiveAlertSeverity,
  {
    sessionId: string;
    sessionTitle: string | null;
    startsAt: string;
    endsAt: string;
    // true = a sessão está em andamento agora (crítico); false = começa em breve (aviso).
    live: boolean;
    total: number;
    formAssignments: { formAssignmentId: string; projectId: string; projectName: string; formName: string }[];
  }
>;

// Vínculos de acesso ABERTO que ninguém começou: qualquer avaliador pode entrar, então é só aviso.
export type OpenAssignmentUnclaimedAlert = LiveAlertBase<
  "open_assignment_unclaimed",
  "warning",
  {
    sessionId: string;
    sessionTitle: string | null;
    startsAt: string;
    endsAt: string;
    live: boolean;
    total: number;
    formAssignments: { formAssignmentId: string; projectId: string; projectName: string; formName: string }[];
  }
>;

export type EvaluatorAbsentAlert = LiveAlertBase<
  "evaluator_absent",
  "warning",
  {
    evaluatorId: string;
    evaluatorName: string;
    avatarUrl?: string;
    sessionId: string;
    sessionTitle: string | null;
    openEvaluations: number;
    absentSince: string;
    absentMinutes: number;
  }
>;

export type EvaluationsOverdueAlert = LiveAlertBase<
  "evaluations_overdue",
  "warning",
  { sessionId: string; sessionTitle: string | null; endedAt: string; openEvaluations: number; evaluators: number }
>;

// Horário marcado do avaliador caiu fora da janela da sessão (sessão sincronizada/trocada depois de marcar).
export type ScheduleOutsideWindowAlert = LiveAlertBase<
  "schedule_outside_window",
  "warning",
  {
    sessionId: string;
    sessionTitle: string | null;
    startsAt: string;
    endsAt: string;
    evaluators: number;
    total: number;
    items: {
      formAssignmentId: string;
      projectId: string;
      projectName: string;
      formName: string;
      evaluatorId: string;
      evaluatorName: string;
      scheduledAt: string;
    }[];
  }
>;

export type LiveAlert =
  | LifecycleErrorAlert
  | SessionWithoutEvaluatorAlert
  | OpenAssignmentUnclaimedAlert
  | EvaluatorAbsentAlert
  | EvaluationsOverdueAlert
  | ScheduleOutsideWindowAlert;

export interface LiveAlertsResponse {
  alerts: LiveAlert[];
  generatedAt: string;
  absentAfterMinutes: number;
  // false = a presença (Redis) não respondeu — os alertas de ausência foram suprimidos.
  presenceAvailable: boolean;
}
