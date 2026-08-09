import type {
  EventPeriod,
  EventPeriodSlot,
  SingleSlot,
  WeeklySlot,
} from "@/shared/types/features/period/period.types";
import { expandSlotDates } from "@/shared/utils/period/formatPeriod";

type PeriodInput = EventPeriod | null | undefined;

const MONTHS_PT = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const WEEKDAY_FULL_NAMES: Record<number, string> = {
  0: "Domingo",
  1: "Segunda",
  2: "Terça",
  3: "Quarta",
  4: "Quinta",
  5: "Sexta",
  6: "Sábado",
};

function parseDateYMD(d: string): Date {
  return new Date(`${d}T00:00:00`); // força local
}

function formatDate(iso: string): string {
  const d = parseDateYMD(iso);
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${MONTHS_PT[d.getMonth()]}`;
}

function fmtDateBR(d: Date): string {
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/**
 * Formata o range de datas do período (independente de slots/horários).
 * Exemplos:
 *   "22 Mai – 26 Mai 2025"
 *   "22 Mai 2025" (evento de um dia)
 *   null (sem período)
 *
 * Não representa horário: um EventPeriod pode ter múltiplos slots com
 * horários e janelas de dias diferentes entre si (ver formatEventSlotsSummary).
 */
export function formatEventPeriodLabel(period?: PeriodInput): string | null {
  if (!period?.startDate) return null;

  const start = formatDate(period.startDate);

  if (!period.endDate || period.endDate === period.startDate) {
    const year = parseDateYMD(period.startDate).getFullYear();
    return `${start} ${year}`;
  }

  const end = formatDate(period.endDate);
  const year = parseDateYMD(period.endDate).getFullYear();

  return `${start} – ${end} ${year}`;
}

/**
 * Horário de início do primeiro slot cadastrado.
 * Uso restrito: preview compacto (chip de calendário) onde só cabe 1 horário.
 * Não usar para representar o evento inteiro quando houver múltiplos slots
 * com horários diferentes — nesse caso use formatEventSlotsSummary.
 */
export function formatEventStartTime(period?: PeriodInput): string | null {
  if (!period?.slots?.length) return null;
  return period.slots[0].startTime ?? null;
}

// Diferença em minutos entre "HH:mm" e "HH:mm". Assume que endTime < startTime
// significa que o slot cruza meia-noite (ex: 22:00 -> 01:00 = 3h).
function diffMinutes(startTime: string, endTime: string): number | null {
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  if ([sh, sm, eh, em].some((n) => Number.isNaN(n))) return null;

  let diff = eh * 60 + em - (sh * 60 + sm);
  if (diff < 0) diff += 24 * 60;
  return diff;
}

function formatMinutesAsDuration(totalMinutes: number): string {
  if (totalMinutes <= 0) return "0min";
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes}min`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h${minutes}min`;
}

function formatTimeString(time?: string | null): string {
  if (!time) return "—";
  const [hh, mm = 0] = time.split(":").map((n) => parseInt(n, 10));
  if (Number.isNaN(hh)) return "—";
  return `${hh}:${String(mm).padStart(2, "0")}`;
}

/**
 * Datas (Date[]) em que um slot ocorre, dentro dos limites do período.
 * Delega para expandSlotDates (formatPeriod.ts) — única fonte de verdade
 * para expansão de recorrência, evitando duas implementações divergentes.
 */
export function computeSlotOccurrenceDates(
  slot: EventPeriodSlot,
  periodStart: Date,
  periodEnd: Date | null,
  periodExcludedDates: string[] = [],
): Date[] {
  const { dates } = expandSlotDates(
    slot,
    periodStart,
    periodEnd,
    periodExcludedDates,
  );
  return dates.map((d) => parseDateYMD(d));
}

export interface SlotSummaryLine {
  slotId: string;
  title: string | null;
  recurrenceLabel: string;
  timeRangeText: string;
  occurrences: number;
  minutesPerOccurrence: number;
  totalMinutes: number;
  durationText: string;
  totalText: string;
}

// Descreve em texto a regra de recorrência do slot (dias em que ele ocorre).
function buildRecurrenceLabel(slot: EventPeriodSlot, occDates: Date[]): string {
  if (slot.recurrence === "single") {
    const d = occDates[0];
    return d
      ? `Em ${fmtDateBR(d)} (${WEEKDAY_FULL_NAMES[d.getDay()]})`
      : `Em ${(slot as SingleSlot).date}`;
  }

  if (slot.recurrence === "daily") {
    if (occDates.length === 0)
      return "Diariamente — sem ocorrências no período";
    if (occDates.length === 1) {
      const d = occDates[0];
      return `Em ${fmtDateBR(d)} (${WEEKDAY_FULL_NAMES[d.getDay()]})`;
    }
    const first = occDates[0];
    const last = occDates[occDates.length - 1];
    return `Diariamente (${fmtDateBR(first)} - ${fmtDateBR(last)})`;
  }

  // weekly
  const weekdays = (slot as WeeklySlot).weekdays ?? [];
  const weekdayNames = weekdays.map((w) => WEEKDAY_FULL_NAMES[w] ?? `#${w}`);
  if (occDates.length === 0) {
    return `Semanalmente (${weekdayNames.join(", ")}) — sem ocorrências no período`;
  }
  const first = occDates[0];
  const last = occDates[occDates.length - 1];
  return `Semanalmente, ${weekdayNames.join("/")} (${fmtDateBR(first)} - ${fmtDateBR(last)})`;
}

/**
 * Uma linha de resumo por slot: recorrência (quando ocorre) + horário +
 * duração por ocorrência x nº de ocorrências = total do slot.
 * Base para formatEventSlotsSummary e para o cálculo agregado de
 * formatEventDuration — cada slot é tratado de forma isolada porque
 * pode ter janela de dias e horário completamente diferentes dos outros.
 */
export function formatSlotSummaryLine(
  slot: EventPeriodSlot,
  periodStart: Date,
  periodEnd: Date | null,
  periodExcludedDates: string[] = [],
): SlotSummaryLine {
  const occDates = computeSlotOccurrenceDates(
    slot,
    periodStart,
    periodEnd,
    periodExcludedDates,
  );
  const occurrences = occDates.length;

  const minutes = diffMinutes(slot.startTime, slot.endTime);
  const minutesPerOccurrence = minutes && minutes > 0 ? minutes : 0;
  const totalMinutes = minutesPerOccurrence * occurrences;

  const timeRangeText =
    minutesPerOccurrence > 0
      ? `das ${formatTimeString(slot.startTime)} às ${formatTimeString(slot.endTime)}`
      : "horário inválido";

  return {
    slotId: slot.id,
    title: slot.meta?.title ?? null,
    recurrenceLabel: buildRecurrenceLabel(slot, occDates),
    timeRangeText,
    occurrences,
    minutesPerOccurrence,
    totalMinutes,
    durationText: formatMinutesAsDuration(minutesPerOccurrence),
    totalText: formatMinutesAsDuration(totalMinutes),
  };
}

/**
 * Resumo completo do período: uma linha por slot. Use isto (não
 * formatEventPeriodLabel + formatEventStartTime) sempre que o card/drawer
 * precisar comunicar horário — um único "range · horário" no topo mente
 * quando há mais de um slot com dias/horários distintos.
 */
export function formatEventSlotsSummary(
  period?: PeriodInput,
): SlotSummaryLine[] {
  if (!period?.startDate || !period.slots?.length) return [];

  const periodStart = parseDateYMD(period.startDate);
  const periodEnd = period.endDate ? parseDateYMD(period.endDate) : null;
  const periodExcludedDates = period.excludedDates ?? [];

  return period.slots.map((slot) =>
    formatSlotSummaryLine(slot, periodStart, periodEnd, periodExcludedDates),
  );
}

/**
 * Duração total do evento somando o total de todos os slots
 * (duração por ocorrência x nº de ocorrências, cada slot expandido em sua
 * própria janela de dias). Reaproveita formatEventSlotsSummary para não
 * duplicar o cálculo de minutos em dois lugares.
 * Ex: slot single 08h-12h (1 dia, 4h) + slot daily 14h-18h por 4 dias (16h)
 *     -> total "20h"
 */
export function formatEventDuration(period?: PeriodInput): string | null {
  const lines = formatEventSlotsSummary(period);
  if (lines.length === 0) return null;

  const totalMinutes = lines.reduce((sum, l) => sum + l.totalMinutes, 0);
  return totalMinutes > 0 ? formatMinutesAsDuration(totalMinutes) : null;
}
