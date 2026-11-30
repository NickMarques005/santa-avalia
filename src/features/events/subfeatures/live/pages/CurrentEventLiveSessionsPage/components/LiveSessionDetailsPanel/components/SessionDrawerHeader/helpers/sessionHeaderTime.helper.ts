import type { OccurrenceTemporalState } from "@/features/events/types/event.live.evaluation.types";

const LOCALE = "pt-BR";
const DAY_MS = 86_400_000;

const partsOf = (
  date: Date,
  timeZone: string,
  options: Intl.DateTimeFormatOptions,
) =>
  Object.fromEntries(
    new Intl.DateTimeFormat(LOCALE, { timeZone, ...options })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );

// "13h00" — sempre no fuso do evento, nunca no do navegador.
export function formatSessionClock(iso: string, timeZone: string): string {
  const p = partsOf(new Date(iso), timeZone, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  return `${p.hour}h${p.minute}`;
}

// "dom, 11 out" (ou "Dom, 11 out" com capitalize).
export function formatSessionShortDate(
  iso: string,
  timeZone: string,
  capitalize = false,
): string {
  const p = partsOf(new Date(iso), timeZone, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const weekday = p.weekday.replace(".", "");
  const label = capitalize
    ? weekday.charAt(0).toUpperCase() + weekday.slice(1)
    : weekday;
  return `${label}, ${p.day} ${p.month.replace(".", "")}`;
}

// "5h 52min" / "2h" / "40min" — mínimo de 1min pra nunca exibir "0min".
function formatRemaining(ms: number): string {
  const total = Math.max(1, Math.ceil(ms / 60_000));
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours === 0) return `${minutes}min`;
  return minutes === 0 ? `${hours}h` : `${hours}h ${minutes}min`;
}

// Dias de calendário (no fuso do evento) entre dois instantes.
function calendarDaysBetween(from: Date, to: Date, timeZone: string): number {
  const stamp = (date: Date) => {
    const p = partsOf(date, timeZone, {
      year: "numeric",
      month: "numeric",
      day: "numeric",
    });
    return Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day));
  };
  return Math.round((stamp(to) - stamp(from)) / DAY_MS);
}

// Linha de tempo contextual do cabeçalho da sessão.
export function buildSessionTimeLine(
  status: OccurrenceTemporalState,
  startsAt: string,
  endsAt: string,
  now: Date,
  timeZone: string,
): string {
  if (status === "active") {
    return `Termina em ${formatRemaining(new Date(endsAt).getTime() - now.getTime())}`;
  }
  if (status === "ended") {
    return `Encerrada às ${formatSessionClock(endsAt, timeZone)}`;
  }

  const start = new Date(startsAt);
  const msToStart = start.getTime() - now.getTime();
  if (msToStart <= DAY_MS) return `Começa em ${formatRemaining(msToStart)}`;

  const clock = formatSessionClock(startsAt, timeZone);
  return calendarDaysBetween(now, start, timeZone) === 1
    ? `Começa amanhã às ${clock}`
    : `Começa ${formatSessionShortDate(startsAt, timeZone)} às ${clock}`;
}
