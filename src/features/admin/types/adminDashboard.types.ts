import type { TimelinePeriodKey } from "@/shared/types/common/period/period.types";
import type { AdminEventItem } from "@/shared/types/event/event.item.types";

/** GET /admin/dashboard/stats */
export interface AdminDashboardStats {
  users: { active: number; newLast7Days: number };
  events: { total: number; inProgress: number; upcoming: number };
  reports: { generatedLast30Days: number; exportedLast30Days: number };
  alerts: { last24h: number; errors: number };
}

export type DashboardBucketUnit = "hour" | "day" | "month";

/** GET /admin/dashboard/evaluations-timeline?period — `start` é o início do bucket (ISO, UTC). */
export interface AdminEvaluationsTimeline {
  period: TimelinePeriodKey;
  unit: DashboardBucketUnit;
  buckets: { start: string; count: number }[];
  total: number;
}

/** GET /admin/dashboard/user-activity?period */
export interface AdminUserActivity {
  period: TimelinePeriodKey;
  unit: DashboardBucketUnit;
  buckets: { start: string; logins: number; activeUsers: number; formsEdited: number }[];
  /** Únicos no período inteiro (não é a soma dos buckets). */
  totals: { logins: number; activeUsers: number; formsEdited: number };
}

/** GET /admin/dashboard/forms-overview — acervo sempre presente; `live` só com evento/apresentação em andamento. */
export interface AdminFormsOverview {
  /** Fora da lixeira. */
  total: number;
  createdLast30Days: number;
  byType: { single: number; event: number; presentation: number };
  /** Rascunhos sem edição há mais de 30 dias. */
  staleDrafts: number;
  /** Na lixeira, apagados de vez nos próximos 7 dias. */
  trashExpiringSoon: number;
  /** Modelos de formulário ativos. */
  templates: number;
  live: {
    /** Publicados em eventos em andamento + em uso em apresentações em andamento. */
    forms: number;
    events: number;
    presentations: number;
    /** Enviadas / total de avaliações dos eventos em andamento (0–100). */
    responseRate: number;
  } | null;
}

/** GET /admin/dashboard/projects-overview — por etapa do evento; `live` só com evento em andamento. */
export interface AdminProjectsOverview {
  total: number;
  createdLast30Days: number;
  byStage: { waiting: number; evaluating: number; finished: number };
  /** Projetos premiados em eventos com resultado divulgado. */
  awarded: number;
  /** Avaliações enviadas por projeto de evento terminado; `null` sem evento terminado. */
  avgEvaluationsPerProject: number | null;
  /** Projetos com "não compareceu" em eventos terminados. */
  noShow: number;
  live: {
    events: number;
    /** Projetos com avaliações e nenhuma iniciada. */
    pending: number;
    total: number;
    /** Top 5 por pendentes. */
    byEvent: { eventId: string; eventName: string; slug: string; evaluated: number; pending: number }[];
  } | null;
}

/** GET /admin/dashboard/events-attention */
export type AdminAttentionEvent = AdminEventItem & { overdueCount?: number };
