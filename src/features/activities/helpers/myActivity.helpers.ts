import { Activity } from "@/features/activities/types/activity.types";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { getActivityEntityTypeLabel } from "../constants/activityEntityType.config";

/**
 * Unicidade de leitura por tipo:
 * - app/user: têm isRead persistido por usuário
 * - event: usa o watermark (lastSeenAt) global, igual à página de evento
 */
export function isMyActivityUnread(
  activity: Activity,
  lastSeen: ActivityLastSeen | null,
): boolean {
  if (activity.activityType === "app" || activity.activityType === "user") {
    return !activity.isRead;
  }

  // event
  if (!lastSeen) return true;
  if (lastSeen.unmarkedActivityIds?.includes(activity.id)) return true;
  return new Date(activity.createdAt).getTime() > new Date(lastSeen.lastSeenAt).getTime();
}

export function formatMyActivitySummary(
  total: number,
  unread: number,
  entityFilter?: string | "all",
): string {
  const typeText =
    entityFilter && entityFilter !== "all"
      ? ` de ${getActivityEntityTypeLabel(entityFilter.toLowerCase())}`
      : "";
  const unreadText = unread > 0 ? ` • ${unread} não ${unread === 1 ? "lida" : "lidas"}` : "";

  return `${total} ${total === 1 ? "atividade" : "atividades"}${typeText}${unreadText}`;
}

export function exportMyActivitiesToCSV(activities: Activity[]): string {
  const headers = ["ID", "Tipo", "Mensagem", "Entidade", "Data"];

  const rows = activities.map((a) => [
    a.id,
    a.activityType,
    `"${a.message.replace(/"/g, '""')}"`,
    a.entity.label || "",
    a.createdAt,
  ]);

  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

export function downloadMyActivitiesCSV(activities: Activity[], filename = "minhas-atividades.csv"): void {
  const csvContent = exportMyActivitiesToCSV(activities);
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

export function countActivitiesByEntityType(activities: Activity[]): Record<string, number> {
  const counts: Record<string, number> = {};
  activities.forEach((a) => {
    const type = a.entity?.type ?? "default";
    counts[type] = (counts[type] || 0) + 1;
  });
  return counts;
}