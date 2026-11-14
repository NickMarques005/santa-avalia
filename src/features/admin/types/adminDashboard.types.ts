import type { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import type { AdminEventItem } from "@/features/events/types/event.item.types";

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

/** GET /admin/dashboard/forms-activity */
export interface AdminFormsActivity {
  /** Formulários publicados em eventos em andamento. */
  activeEventForms: number;
  /** Formulários em uso em apresentações em andamento. */
  activeIndividualForms: number;
  /** Avaliações enviadas nesses eventos nos últimos 7 dias. */
  totalResponses: number;
  /** Enviadas / total de avaliações desses eventos (0–100). */
  responseRate: number;
  daily: { date: string; responses: number }[];
}

/** GET /admin/dashboard/pending-projects */
export interface AdminPendingProjects {
  totalPending: number;
  totalProjects: number;
  pendingRate: number;
  byEvent: { eventId: string; eventName: string; slug: string; evaluated: number; pending: number }[];
}

/** GET /admin/dashboard/events-attention */
export type AdminAttentionEvent = AdminEventItem & { overdueCount?: number };
