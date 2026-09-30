// Espelha `event.readiness.types.ts` do backend (Fase 1.A) — a prontidão de publicação é calculada
// SÓ lá (`GET /events/:id/publish-readiness`, reexecutada no `POST /publish`); o front apenas exibe.

export type EventReadinessSeverity = "blocker" | "warning";

export type EventReadinessCode =
  | "period_missing"
  | "period_invalid"
  | "period_ended"
  | "no_projects"
  | "project_without_form"
  | "form_not_published"
  | "project_not_published"
  | "weights_not_100"
  | "sessions_unassigned"
  | "no_evaluators"
  | "restricted_without_evaluator"
  | "no_members"
  | "missing_description"
  | "missing_banner"
  | "registration_without_deadline";

export type EventReadinessFixTarget =
  | "info"
  | "members"
  | "projects"
  | "forms"
  | "form_assignments"
  | "sessions"
  | "settings";

export interface EventReadinessItem {
  id: string;
  name: string;
  detail?: string;
}

export interface EventReadinessIssue {
  code: EventReadinessCode;
  severity: EventReadinessSeverity;
  message: string;
  meta: {
    fixTarget: EventReadinessFixTarget;
    count?: number;
    items?: EventReadinessItem[];
  };
}

export interface EventPublishSchedule {
  scheduledStartAt: string;
  scheduledEndAt: string;
  /** true quando o início já passou: o evento começa assim que publicado. */
  startsImmediately: boolean;
}

export interface EventPublishReadinessData {
  canPublish: boolean;
  issues: EventReadinessIssue[];
  schedule: EventPublishSchedule | null;
  timezone: string;
  computedAt: string;
}

// Item do checklist de "setup do evento" (popover do header) — agrupa os códigos de blocker por
// requisito legível. `satisfied` = nenhum blocker desse grupo; `detail` = mensagem do backend.
export interface EventPublishReadinessCheck {
  key: string;
  label: string;
  satisfied: boolean;
  detail?: string;
}

/**
 * Códigos que o backend devolve em erros do fluxo de publicação (`DefaultRequestError.code`).
 * `EVENT_NOT_READY` (422) traz `EventPublishReadinessData` em `error.data`.
 */
export const EVENT_NOT_READY_CODE = "EVENT_NOT_READY";
export const EVENT_HAS_EVALUATIONS_CODE = "EVENT_HAS_EVALUATIONS";
