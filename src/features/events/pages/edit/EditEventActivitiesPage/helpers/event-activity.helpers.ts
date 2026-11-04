import {
  EventActivity,
  EventActivityScope,
} from "@/features/activities/types/activity.types";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { getActivityScopeLabel } from "@/features/activities/constants/activity-scope.map.labels";
import { isEventActivityUnread } from "@/features/activities/helpers/activityLastSeen.helpers";
import { stripActivityMarkup } from "@/features/activities/helpers/activityMarkup.helpers";

/**
 * Exporta atividades para CSV
 */
export function exportActivitiesToCSV(
  activities: EventActivity[],
  lastSeen: ActivityLastSeen | null,
): string {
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
    `"${stripActivityMarkup(activity.message).replace(/"/g, '""')}"`,
    activity.kind,
    activity.scope,
    activity.actor?.name || "",
    activity.severity || "",
    isEventActivityUnread(activity, lastSeen) ? "Não" : "Sim",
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
  lastSeen: ActivityLastSeen | null,
  filename = "atividades.csv",
): void {
  const csvContent = exportActivitiesToCSV(activities, lastSeen);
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
