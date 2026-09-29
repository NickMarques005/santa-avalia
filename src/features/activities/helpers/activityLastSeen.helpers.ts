import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import type { EventActivity } from "@/features/activities/types/activity.types";

/**
 * isUnread(activity, lastSeen) do RDN (activities-rules.txt, seção
 * "READ / SEEN"). Nunca lê activity.isRead — EventActivity não tem esse
 * campo. lastSeen ausente (usuário nunca abriu o feed do evento) = tudo
 * não lido.
 */
export function isEventActivityUnread(
  activity: EventActivity,
  lastSeen: ActivityLastSeen | null | undefined,
): boolean {
  if (!lastSeen) return true;

  const isExplicitlyUnmarked = lastSeen.unmarkedActivityIds?.includes(activity.id) ?? false;
  if (isExplicitlyUnmarked) return true;

  const isExplicitlyRead = lastSeen.readActivityIds?.includes(activity.id) ?? false;
  if (isExplicitlyRead) return false;

  return new Date(activity.createdAt) > new Date(lastSeen.lastSeenAt);
}

/**
 * Contagem de não lidas usando o watermark como corte — não itera todo o
 * histórico. Ver RDN, seção "Contagem de não lidas (badge)".
 */
export function countUnreadEventActivities(
  activities: EventActivity[],
  lastSeen: ActivityLastSeen | null | undefined,
): number {
  return activities.filter((activity) => isEventActivityUnread(activity, lastSeen)).length;
}