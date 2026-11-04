import type { SessionCalendarStatus } from "../types";

export const STATUS_LABEL: Record<SessionCalendarStatus, string> = {
  finished: "Encerrada",
  live: "Ao vivo",
  scheduled: "Agendada",
};

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

// "13:00" -> "13h00" no fuso do EVENTO
export function formatSessionTime(iso: string, timezone: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(new Date(iso))
    .replace(":", "h");
}

export function formatSessionTimeRange(startsAt: string, endsAt: string, timezone: string): string {
  return `${formatSessionTime(startsAt, timezone)} - ${formatSessionTime(endsAt, timezone)}`;
}

// "Sex, 9 de outubro"
export function formatSessionDay(iso: string, timezone: string): string {
  const text = new Intl.DateTimeFormat("pt-BR", {
    timeZone: timezone,
    weekday: "short",
    day: "numeric",
    month: "long",
  }).format(new Date(iso));
  return capitalize(text.replace(".", ""));
}

// "Outubro de 2026" (so a 1a letra maiuscula — nada de "Outubro De")
export function formatMonthTitle(date: Date): string {
  return capitalize(new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(date));
}

// "dom." ... "sáb." (CSS poe em maiusculas)
export function getWeekdayLabels(): string[] {
  const formatter = new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" });
  // 2026-01-04 e um domingo
  return Array.from({ length: 7 }, (_, i) => formatter.format(new Date(Date.UTC(2026, 0, 4 + i))));
}

// "4h 51min", "51min", "2d 3h"
export function formatRemaining(ms: number): string {
  const totalMinutes = Math.max(0, Math.floor(ms / 60_000));
  if (totalMinutes < 1) return "menos de 1min";
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return hours > 0 ? `${days}d ${hours}h` : `${days}d`;
  if (hours > 0) return minutes > 0 ? `${hours}h ${String(minutes).padStart(2, "0")}min` : `${hours}h`;
  return `${minutes}min`;
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function buildSessionAriaLabel(
  title: string,
  startsAt: string,
  endsAt: string,
  status: SessionCalendarStatus,
  timezone: string,
): string {
  return `${title}, ${formatSessionDay(startsAt, timezone)}, ${formatSessionTimeRange(startsAt, endsAt, timezone)}, ${STATUS_LABEL[status]}`;
}
