import { EventActivity } from "@/features/activities/types/activity.types";

export interface ActivityGroup {
  key: string;
  label: string;
  activities: EventActivity[];
}

const MS_DAY = 24 * 60 * 60 * 1000;

const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

// grupos com ordem fixa; qualquer coisa fora daqui vira grupo por mês
const FIXED_GROUP_ORDER = ["Hoje", "Ontem", "Esta semana", "Semana passada"];

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfWeek(date: Date): Date {
  const d = startOfDay(date);
  const day = d.getDay(); // 0 = domingo
  const diff = day === 0 ? 6 : day - 1; // semana começa na segunda
  d.setDate(d.getDate() - diff);
  return d;
}

export function getActivityGroupLabel(
  dateStr: string,
  now: Date = new Date(),
): string {
  const date = new Date(dateStr);
  const today = startOfDay(now);
  const activityDay = startOfDay(date);
  const diffDays = Math.round(
    (today.getTime() - activityDay.getTime()) / MS_DAY,
  );

  if (diffDays === 0) return "Hoje";
  if (diffDays === 1) return "Ontem";

  const thisWeekStart = startOfWeek(now);
  if (activityDay.getTime() >= thisWeekStart.getTime()) return "Esta semana";

  const lastWeekStart = new Date(thisWeekStart);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);
  if (activityDay.getTime() >= lastWeekStart.getTime()) return "Semana passada";

  const sameYear = date.getFullYear() === now.getFullYear();
  return sameYear
    ? monthNames[date.getMonth()]
    : `${monthNames[date.getMonth()]} de ${date.getFullYear()}`;
}

export function groupActivitiesByPeriod(
  activities: EventActivity[],
  now: Date = new Date(),
): ActivityGroup[] {
  const map = new Map<string, EventActivity[]>();

  activities.forEach((activity) => {
    const label = getActivityGroupLabel(activity.createdAt, now);
    if (!map.has(label)) map.set(label, []);
    map.get(label)!.push(activity);
  });

  const groups: ActivityGroup[] = Array.from(map.entries()).map(
    ([label, items]) => ({
      key: label,
      label,
      activities: items,
    }),
  );

  groups.sort((a, b) => {
    const ia = FIXED_GROUP_ORDER.indexOf(a.label);
    const ib = FIXED_GROUP_ORDER.indexOf(b.label);

    if (ia !== -1 || ib !== -1) {
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    }

    // grupos por mês: ordena pela data mais recente de cada grupo, decrescente
    const latestA = Math.max(
      ...a.activities.map((x) => new Date(x.createdAt).getTime()),
    );
    const latestB = Math.max(
      ...b.activities.map((x) => new Date(x.createdAt).getTime()),
    );
    return latestB - latestA;
  });

  return groups;
}

export function countActivitiesByScope(
  activities: EventActivity[],
): Record<string, number> {
  const counts: Record<string, number> = {};
  activities.forEach((a) => {
    counts[a.scope] = (counts[a.scope] || 0) + 1;
  });
  return counts;
}
