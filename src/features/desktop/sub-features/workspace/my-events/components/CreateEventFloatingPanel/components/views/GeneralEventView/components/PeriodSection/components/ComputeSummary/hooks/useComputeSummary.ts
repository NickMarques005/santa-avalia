// hooks/useComputeSummary.ts
import {
  EventPeriodSlot,
  SingleSlot,
  WeeklySlot,
} from "@/shared/types/features/period/period.types";

// nomes oficiais para exibição (respeitando índice getDay())
const WEEKDAY_FULL_NAMES: Record<number, string> = {
  0: "Domingo",
  1: "Segunda",
  2: "Terça",
  3: "Quarta",
  4: "Quinta",
  5: "Sexta",
  6: "Sábado",
};

/** parse defensivo da parte de data (mantive sua versão) */
export const parseDateLocal = (s?: string | null): Date | null => {
  if (!s) return null;
  const trimmed = s.trim();
  if (!trimmed) return null;

  const isoDateOnly = /^\d{4}-\d{2}-\d{2}$/;
  if (isoDateOnly.test(trimmed)) {
    const [y, m, d] = trimmed.split("-").map((n) => parseInt(n, 10));
    return new Date(y, m - 1, d);
  }

  const hasTimeOrTZ =
    /T/.test(trimmed) || /Z$/.test(trimmed) || /[+-]\d{2}:\d{2}$/.test(trimmed);
  const dt = new Date(trimmed);
  if (Number.isNaN(dt.getTime())) return null;

  if (hasTimeOrTZ) {
    return new Date(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
  }

  return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
};

const parseTimeToMinutes = (time?: string | null) => {
  if (!time) return NaN;
  const parts = time.split(":").map((n) => parseInt(n, 10));
  const hh = parts[0];
  const mm = parts[1] ?? 0;
  if (Number.isNaN(hh) || Number.isNaN(mm)) return NaN;
  return hh * 60 + mm;
};

const formatTimeString = (timeStr?: string | null) => {
  if (!timeStr) return "—";
  const parts = timeStr.split(":").map((n) => parseInt(n, 10));
  if (parts.length === 0 || Number.isNaN(parts[0])) return "—";
  const hh = parts[0];
  const mm = parts[1] ?? 0;
  return `${hh}:${mm.toString().padStart(2, "0")}`.replace(/^0(?=\d:)/, "");
};

const iterateDatesBetween = (from: Date, to: Date): Date[] => {
  const out: Date[] = [];
  let cur = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  while (cur.getTime() <= end.getTime()) {
    out.push(new Date(cur.getFullYear(), cur.getMonth(), cur.getDate()));
    cur.setDate(cur.getDate() + 1);
  }
  return out;
};

export const formatDuration = (minutes: number) => {
  if (minutes <= 0) return "0m";
  const days = Math.floor(minutes / (60 * 24));
  const hours = Math.floor((minutes % (60 * 24)) / 60);
  const mins = minutes % 60;
  const parts: string[] = [];
  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (mins) parts.push(`${mins}m`);
  return parts.join(" ");
};

const fmtDateBR = (d: Date) =>
  d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

/**
 * Retorna lista de datas (Date[]) onde o slot ocorre dentro do período [start..end].
 * - daily => todos os dias do intervalo
 * - single => [data] se estiver no intervalo
 * - weekly => todas as datas entre start..end cujo getDay() está em weekdays
 */
const computeOccurrenceDatesForSlot = (
  slot: EventPeriodSlot,
  start: Date,
  end: Date
): Date[] => {
  if (slot.recurrence === "daily") {
    return iterateDatesBetween(start, end);
  }
  if (slot.recurrence === "single") {
    const dd = parseDateLocal((slot as SingleSlot).date ?? undefined);
    if (!dd) return [];
    if (dd.getTime() < start.getTime() || dd.getTime() > end.getTime())
      return [];
    return [dd];
  }
  if (slot.recurrence === "weekly") {
    const weekdays = (slot as WeeklySlot).weekdays ?? [];
    if (!Array.isArray(weekdays) || weekdays.length === 0) return [];
    // gerar todas as datas e filtrar por weekday
    return iterateDatesBetween(start, end).filter((d) =>
      weekdays.includes(d.getDay())
    );
  }
  return [];
};

/**
 * Versão melhorada do summary: retorna texto com lista de datas (quando apropriado),
 * pluralização "dia/dias" e tempo por ocorrência.
 */
export const useComputeSlotSummary = (
  slots: EventPeriodSlot[] = [],
  startDate: string,
  endDate?: string | null
) => {
  const start = parseDateLocal(startDate);
  const end = parseDateLocal((endDate && String(endDate).trim()) ? endDate : startDate);

  let totalMinutes = 0;
  const slotSummaries: string[] = [];

  if (!start || !end) return { slotSummaries, totalMinutes };

  for (const s of slots) {
    const startM = parseTimeToMinutes(s.startTime);
    const endM = parseTimeToMinutes(s.endTime);
    const invalidTime = Number.isNaN(startM) || Number.isNaN(endM) || endM <= startM;
    const durPerOccurrence = invalidTime ? 0 : Math.max(0, endM - startM);

    // todas as datas em que o slot ocorre (preciso para weekly e para contar ocorrências)
    const occDates = computeOccurrenceDatesForSlot(s, start, end);
    const occurrences = occDates.length;

    // somatório
    const minutesForSlot = occurrences * durPerOccurrence;
    totalMinutes += minutesForSlot;

    // montar label da recorrência
    let recurrenceLabel = "—";
    if (s.recurrence === "daily") {
      if (start.getTime() === end.getTime()) {
        recurrenceLabel = `Em ${fmtDateBR(start)} (${WEEKDAY_FULL_NAMES[start.getDay()]})`;
      } else {
        recurrenceLabel = `Diariamente (${fmtDateBR(start)} → ${fmtDateBR(end)})`;
      }
    } else if (s.recurrence === "single") {
      const dd = occDates[0];
      recurrenceLabel = dd ? `Em ${fmtDateBR(dd)} (${WEEKDAY_FULL_NAMES[dd.getDay()]})` : `Em ${((s as SingleSlot).date ?? "?")}`;
    } else if (s.recurrence === "weekly") {
      if (occurrences === 0) {
        const weekdayNames = ((s as WeeklySlot).weekdays ?? []).map((w) => WEEKDAY_FULL_NAMES[w] ?? `#${w}`);
        recurrenceLabel = `Semanalmente (${weekdayNames.join(", ")}) — sem ocorrências no período`;
      } else {
        // montar lista de datas reais
        const maxShownDates = 100; // ajuste caso queira limitar
        const shown = occDates.slice(0, maxShownDates).map((d) => `${fmtDateBR(d)} ${WEEKDAY_FULL_NAMES[d.getDay()]}`);
        const extra = occDates.length > maxShownDates ? `; +${occDates.length - maxShownDates} ...` : "";
        recurrenceLabel = `Semanalmente [ ${shown.join("; ")}${extra} ]`;
      }
    }

    // intervalo de horas
    const timeFrom = formatTimeString(s.startTime);
    const timeTo = formatTimeString(s.endTime);
    const timeRangeText = invalidTime ? "horário inválido" : `das ${timeFrom} até ${timeTo}`;

    // pluralização dias
    const daysLabel = occurrences === 1 ? "1 dia" : `${occurrences} dias`;

    const durText = formatDuration(durPerOccurrence);
    const totalForSlotText = formatDuration(minutesForSlot);

    // linha final
    const summaryLine = `${recurrenceLabel} ${timeRangeText} — ${durText} x ${daysLabel} = ${totalForSlotText}`;
    slotSummaries.push(summaryLine);
  }

  return { slotSummaries, totalMinutes };
};
