import { isWithinInterval } from "date-fns";
import {
  EventActivity,
  EventActivityScope,
} from "@/features/activities/types/activity.types";
import { getActivityScopeLabel } from "@/features/activities/constants/activity-scope.map.labels";
import { ActivityPeriodUnit } from "@/features/activities/constants/activity-period-unit.options";
import { resolvePeriodUnitInterval } from "@/features/activities/helpers/activityPeriod.helpers";

/**
 * Filtra atividades por unidade de período+âncora. Quando isRangeActive é false
 * ("Todas"), o filtro de data é ignorado por completo.
 */
export function filterActivitiesByDateRange(
  activities: EventActivity[],
  periodUnit: ActivityPeriodUnit,
  anchorDate: Date,
  isRangeActive: boolean,
): EventActivity[] {
  if (!isRangeActive) return activities;

  const interval = resolvePeriodUnitInterval(periodUnit, anchorDate);
  return activities.filter((activity) =>
    isWithinInterval(new Date(activity.createdAt), interval),
  );
}

/**
 * Filtra atividades por scope
 */
export function filterActivitiesByScope(
  activities: EventActivity[],
  scope: EventActivityScope | "all",
): EventActivity[] {
  if (scope === "all") {
    return activities;
  }

  return activities.filter((activity) => activity.scope === scope);
}

/**
 * Ordena atividades por data (mais recente primeiro)
 */
export function sortActivitiesByDate(
  activities: EventActivity[],
  order: "asc" | "desc" = "desc",
): EventActivity[] {
  return [...activities].sort((a, b) => {
    const timeA = new Date(a.createdAt).getTime();
    const timeB = new Date(b.createdAt).getTime();
    return order === "desc" ? timeB - timeA : timeA - timeB;
  });
}

/**
 * Conta atividades não lidas
 */
export function countUnreadActivities(activities: EventActivity[]): number {
  return activities.filter((activity) => !activity.isRead).length;
}

/**
 * Agrupa atividades por scope
 */
export function groupActivitiesByScope(
  activities: EventActivity[],
): Record<EventActivityScope, EventActivity[]> {
  const groups: Partial<Record<EventActivityScope, EventActivity[]>> = {};

  activities.forEach((activity) => {
    if (!groups[activity.scope]) {
      groups[activity.scope] = [];
    }
    groups[activity.scope]!.push(activity);
  });

  return groups as Record<EventActivityScope, EventActivity[]>;
}

/**
 * Agrupa atividades por data (hoje, ontem, esta semana, mais antigo)
 */
export function groupActivitiesByDate(
  activities: EventActivity[],
): Record<string, EventActivity[]> {
  const now = Date.now();
  const dayMs = 1000 * 60 * 60 * 24;

  const groups: Record<string, EventActivity[]> = {
    today: [],
    yesterday: [],
    thisWeek: [],
    older: [],
  };

  activities.forEach((activity) => {
    const activityTime = new Date(activity.createdAt).getTime();
    const ageInMs = now - activityTime;

    if (ageInMs < dayMs) {
      groups.today.push(activity);
    } else if (ageInMs < dayMs * 2) {
      groups.yesterday.push(activity);
    } else if (ageInMs < dayMs * 7) {
      groups.thisWeek.push(activity);
    } else {
      groups.older.push(activity);
    }
  });

  return groups;
}

/**
 * Exporta atividades para CSV
 */
export function exportActivitiesToCSV(activities: EventActivity[]): string {
  const headers = [
    "ID",
    "Mensagem",
    "Tipo",
    "Scope",
    "Ator",
    "Severidade",
    "Lida",
    "Data",
    "Entidade",
  ];

  const rows = activities.map((activity) => [
    activity.id,
    `"${activity.message.replace(/"/g, '""')}"`,
    activity.kind,
    activity.scope,
    activity.actorName || "",
    activity.severity || "",
    activity.isRead ? "Sim" : "Não",
    activity.createdAt,
    activity.entity.label || "",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  return csvContent;
}

/**
 * Baixa CSV de atividades
 */
export function downloadActivitiesCSV(
  activities: EventActivity[],
  filename = "atividades.csv",
): void {
  const csvContent = exportActivitiesToCSV(activities);
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

/**
 * Formata mensagem de resumo de atividades
 */
export function formatActivitySummary(
  total: number,
  unread: number,
  scope?: EventActivityScope | "all",
): string {
  const scopeText =
    scope && scope !== "all"
      ? ` de ${getActivityScopeLabel(scope).toLowerCase()}`
      : "";
  const unreadText =
    unread > 0 ? ` • ${unread} não ${unread === 1 ? "lida" : "lidas"}` : "";

  return `${total} ${total === 1 ? "atividade" : "atividades"}${scopeText}${unreadText}`;
}
