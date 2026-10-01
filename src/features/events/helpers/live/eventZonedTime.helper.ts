import { DEFAULT_EVENT_TIMEZONE } from "@/features/events/helpers/formatEventSchedule.helper";

// Data/hora "de parede" no fuso do EVENTO (não no do navegador) — o seletor de novo término do live edita o
// horário como o organizador o enxerga no evento, e só depois vira um instante (ISO) para o backend.

const PART_TYPES = ["year", "month", "day", "hour", "minute", "second"] as const;

function getZonedFields(date: Date, timezone: string): Record<(typeof PART_TYPES)[number], number> {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const fields = {} as Record<(typeof PART_TYPES)[number], number>;
  for (const part of formatter.formatToParts(date)) {
    if ((PART_TYPES as readonly string[]).includes(part.type)) {
      fields[part.type as (typeof PART_TYPES)[number]] = Number(part.value);
    }
  }
  return fields;
}

const pad = (value: number) => String(value).padStart(2, "0");

/** ISO → `{ date: "yyyy-MM-dd", time: "HH:mm" }` no fuso do evento. */
export function isoToZonedParts(
  iso: string | null | undefined,
  timezone: string = DEFAULT_EVENT_TIMEZONE,
): { date: string; time: string } | null {
  if (!iso) return null;
  const instant = new Date(iso);
  if (Number.isNaN(instant.getTime())) return null;
  const f = getZonedFields(instant, timezone);
  return { date: `${f.year}-${pad(f.month)}-${pad(f.day)}`, time: `${pad(f.hour)}:${pad(f.minute)}` };
}

/**
 * `"yyyy-MM-dd"` + `"HH:mm"` lidos no fuso do evento → instante em ISO (UTC). Descobre o deslocamento do fuso
 * naquele instante (dois passos cobrem a virada de horário de verão), então vale para qualquer fuso IANA.
 * Devolve `null` se data/hora forem inválidas.
 */
export function zonedPartsToIso(
  date: string,
  time: string,
  timezone: string = DEFAULT_EVENT_TIMEZONE,
): string | null {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const timeMatch = /^(\d{2}):(\d{2})$/.exec(time);
  if (!dateMatch || !timeMatch) return null;

  const [year, month, day] = dateMatch.slice(1).map(Number);
  const [hour, minute] = timeMatch.slice(1).map(Number);
  const wallAsUtc = Date.UTC(year, month - 1, day, hour, minute);

  // Date.UTC "rola" valores fora do intervalo (mês 13 vira janeiro) — rejeita em vez de aceitar em silêncio.
  const check = new Date(wallAsUtc);
  if (
    hour > 23 ||
    minute > 59 ||
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  const offsetAt = (instantMs: number) => {
    const f = getZonedFields(new Date(instantMs), timezone);
    return Date.UTC(f.year, f.month - 1, f.day, f.hour, f.minute, f.second) - instantMs;
  };

  const firstGuess = wallAsUtc - offsetAt(wallAsUtc);
  const result = wallAsUtc - offsetAt(firstGuess);
  return Number.isNaN(result) ? null : new Date(result).toISOString();
}

/** Soma minutos a um ISO (os chips "+15/+30/+60 min" do estender prazo). */
export function addMinutesToIso(iso: string, minutes: number): string | null {
  const base = Date.parse(iso);
  return Number.isNaN(base) ? null : new Date(base + minutes * 60_000).toISOString();
}
