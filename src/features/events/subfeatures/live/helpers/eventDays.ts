import type { Occurrence } from "@/shared/types/common/period/period.types";
import { DEFAULT_EVENT_TIMEZONE } from "../../../helpers/formatEventSchedule.helper";

const DAY_MS = 86_400_000;
// Eventos muito longos não viram centenas de cards: o slider recebe uma janela de dias em torno de hoje.
const MAX_DAYS_RENDERED = 60;

// "2026-10-09" no fuso do EVENTO (en-CA formata como ISO) — o dia do evento não muda com o fuso do navegador.
const dayKey = (iso: string | Date, timezone: string): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(
    new Date(iso),
  );

// Aritmética de dias sobre a chave (UTC puro: sem horário de verão no meio).
const keyToUtcMs = (key: string) => Date.parse(`${key}T00:00:00Z`);

export const isActiveOccurrence = (occurrence: Occurrence) =>
  occurrence.status !== "cancelled" && occurrence.status !== "superseded";

export interface EventDayChip {
  key: string;
  weekday: string;
  dayOfMonth: number;
  month: string;
  /** Sessões que começam neste dia. */
  sessionsCount: number;
  state: "done" | "today" | "upcoming";
}

export interface EventDayProgress {
  total: number;
  /** 1..total — o dia corrente do evento (ou o último/primeiro quando "hoje" está fora do período). */
  current: number;
  /** 0..1 do tempo decorrido entre o início e o término previstos. */
  elapsedRatio: number;
  /** Dias que ainda faltam depois de hoje (0 no último dia). */
  daysLeft: number;
  /** Os dias do evento (até MAX_DAYS_RENDERED, em torno de hoje). */
  days: EventDayChip[];
}

/** Quantidade de dias corridos do período (início e término inclusos), no fuso do evento. */
export function countEventDays(startIso?: string | null, endIso?: string | null, timezone = DEFAULT_EVENT_TIMEZONE) {
  if (!startIso || !endIso) return 0;
  const diff = (keyToUtcMs(dayKey(endIso, timezone)) - keyToUtcMs(dayKey(startIso, timezone))) / DAY_MS;
  return diff >= 0 ? diff + 1 : 0;
}

export function buildEventDayProgress(
  startIso: string | null | undefined,
  endIso: string | null | undefined,
  now: Date,
  occurrences: Occurrence[] = [],
  timezone = DEFAULT_EVENT_TIMEZONE,
): EventDayProgress | null {
  const total = countEventDays(startIso, endIso, timezone);
  if (!startIso || !endIso || total === 0) return null;

  const startMs = keyToUtcMs(dayKey(startIso, timezone));
  const todayIndex = (keyToUtcMs(dayKey(now, timezone)) - startMs) / DAY_MS;
  const center = Math.min(Math.max(todayIndex, 0), total - 1);

  const rendered = Math.min(total, MAX_DAYS_RENDERED);
  const from = Math.min(Math.max(center - Math.floor(rendered / 2), 0), total - rendered);

  const sessionsByDay = new Map<string, number>();
  for (const occurrence of occurrences.filter(isActiveOccurrence)) {
    const key = dayKey(occurrence.startsAt, timezone);
    sessionsByDay.set(key, (sessionsByDay.get(key) ?? 0) + 1);
  }

  const weekdayFmt = new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" });
  const monthFmt = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" });
  const days = Array.from({ length: rendered }, (_, i): EventDayChip => {
    const index = from + i;
    const date = new Date(startMs + index * DAY_MS);
    const key = date.toISOString().slice(0, 10);
    const weekday = weekdayFmt.format(date).replace(".", "");
    return {
      key,
      weekday: weekday.charAt(0).toUpperCase() + weekday.slice(1),
      dayOfMonth: date.getUTCDate(),
      month: monthFmt.format(date).replace(".", ""),
      sessionsCount: sessionsByDay.get(key) ?? 0,
      state: index < todayIndex ? "done" : index === todayIndex ? "today" : "upcoming",
    };
  });

  const span = Date.parse(endIso) - Date.parse(startIso);
  const elapsedRatio = span > 0 ? Math.min(Math.max((now.getTime() - Date.parse(startIso)) / span, 0), 1) : 0;

  return { total, current: center + 1, elapsedRatio, daysLeft: total - (center + 1), days };
}

export interface NextSession {
  startsAt: string;
  endsAt: string;
  /** A sessão já começou e ainda não terminou. */
  isLive: boolean;
  /** "today" | "tomorrow" | "later" em relação a agora, no fuso do evento. */
  when: "today" | "tomorrow" | "later";
}

/** Sessão em andamento ou, na falta, a próxima a começar. */
export function findNextSession(
  occurrences: Occurrence[],
  now: Date,
  timezone = DEFAULT_EVENT_TIMEZONE,
): NextSession | null {
  const nowMs = now.getTime();
  const upcoming = occurrences
    .filter(isActiveOccurrence)
    .filter((occ) => new Date(occ.endsAt).getTime() > nowMs)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0];
  if (!upcoming) return null;

  const dayDiff = (keyToUtcMs(dayKey(upcoming.startsAt, timezone)) - keyToUtcMs(dayKey(now, timezone))) / DAY_MS;
  return {
    startsAt: upcoming.startsAt,
    endsAt: upcoming.endsAt,
    isLive: new Date(upcoming.startsAt).getTime() <= nowMs,
    when: dayDiff <= 0 ? "today" : dayDiff === 1 ? "tomorrow" : "later",
  };
}
