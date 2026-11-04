const LOCALE = "pt-BR";
const DAY_MS = 24 * 60 * 60 * 1000;

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

// "13h00" no fuso do evento.
export function formatSessionTime(iso: string, timeZone?: string | null): string {
  const parts = new Intl.DateTimeFormat(LOCALE, { timeZone: timeZone ?? undefined, hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "00";
  return `${get("hour")}h${get("minute")}`;
}

// "13h00 – 22h00"
export function formatSessionTimeRange(startsAt: string, endsAt: string, timeZone?: string | null): string {
  return `${formatSessionTime(startsAt, timeZone)} – ${formatSessionTime(endsAt, timeZone)}`;
}

const dayKey = (date: Date, timeZone?: string | null) => new Intl.DateTimeFormat("en-CA", { timeZone: timeZone ?? undefined }).format(date);

// "Sex, 10 out"
function formatSessionDate(iso: string, timeZone?: string | null): string {
  const parts = new Intl.DateTimeFormat(LOCALE, { timeZone: timeZone ?? undefined, weekday: "short", day: "numeric", month: "short" }).formatToParts(new Date(iso));
  const get = (type: string) => (parts.find((part) => part.type === type)?.value ?? "").replace(".", "");
  return `${capitalize(get("weekday"))}, ${get("day")} ${get("month")}`;
}

// "Hoje" / "Amanhã" / "Sex, 10 out", comparando o dia no fuso do evento.
export function formatSessionDayLabel(iso: string, now: Date, timeZone?: string | null): string {
  const target = dayKey(new Date(iso), timeZone);
  if (target === dayKey(now, timeZone)) return "Hoje";
  if (target === dayKey(new Date(now.getTime() + DAY_MS), timeZone)) return "Amanhã";
  return formatSessionDate(iso, timeZone);
}

// "3h 12min" / "45 min"
export function formatSessionCountdown(startsAt: string, now: Date): string {
  const totalMinutes = Math.max(0, Math.ceil((Date.parse(startsAt) - now.getTime()) / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}min` : `${minutes} min`;
}
