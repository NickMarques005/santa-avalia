import {
  EventPeriodSlot,
  SingleSlot,
  WeeklySlot,
} from "@/shared/types/features/period/period.types";
import { parseDateLocal } from "@/shared/utils/date/dateConverter";
import {
  parseTimeToMinutes,
} from "@/shared/utils/date/timeConverter";
import { iterateDatesBetween } from "@/shared/utils/date/dateRangeCalculator";
import { formatTimeDuration, formatTimeString } from "@/shared/utils/date/formatTime";
import { formatDateBRFromDate } from "@/shared/utils/date/formatDate";

const WEEKDAY_FULL_NAMES: Record<number, string> = {
  0: "Domingo",
  1: "Segunda",
  2: "Terça",
  3: "Quarta",
  4: "Quinta",
  5: "Sexta",
  6: "Sábado",
};

export interface EventPeriodSummaryResult {
  slotSummaries: string[];
  totalMinutes: number;
}

function computeOccurrenceDatesForSlot(
  slot: EventPeriodSlot,
  start: Date,
  end: Date,
): Date[] {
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
    return iterateDatesBetween(start, end).filter((d) =>
      weekdays.includes(d.getDay()),
    );
  }
  return [];
}

// Calcula o resumo textual de cada slot de um período de evento (recorrência,
// horário, quantidade de ocorrências e duração total) e o tempo total
// agregado. Função pura de domínio: reutilizável em qualquer tela que exiba
// ou processe o período de um evento, não só no summary do formulário de
// criação.
export function computeEventPeriodSummary(
  slots: EventPeriodSlot[] = [],
  startDate: string,
  endDate?: string | null,
): EventPeriodSummaryResult {
  const start = parseDateLocal(startDate);
  const end = parseDateLocal(
    endDate && String(endDate).trim() ? endDate : startDate,
  );

  let totalMinutes = 0;
  const slotSummaries: string[] = [];

  if (!start || !end) return { slotSummaries, totalMinutes };

  for (const s of slots) {
    const startM = parseTimeToMinutes(s.startTime);
    const endM = parseTimeToMinutes(s.endTime);
    const invalidTime = Number.isNaN(startM) || Number.isNaN(endM) || endM <= startM;
    const durPerOccurrence = invalidTime ? 0 : Math.max(0, endM - startM);

    const occDates = computeOccurrenceDatesForSlot(s, start, end);
    const occurrences = occDates.length;

    const minutesForSlot = occurrences * durPerOccurrence;
    totalMinutes += minutesForSlot;

    let recurrenceLabel = "—";
    if (s.recurrence === "daily") {
      if (start.getTime() === end.getTime()) {
        recurrenceLabel = `Em ${formatDateBRFromDate(start)} (${WEEKDAY_FULL_NAMES[start.getDay()]})`;
      } else {
        recurrenceLabel = `Diariamente (${formatDateBRFromDate(start)} → ${formatDateBRFromDate(end)})`;
      }
    } else if (s.recurrence === "single") {
      const dd = occDates[0];
      recurrenceLabel = dd
        ? `Em ${formatDateBRFromDate(dd)} (${WEEKDAY_FULL_NAMES[dd.getDay()]})`
        : `Em ${(s as SingleSlot).date ?? "?"}`;
    } else if (s.recurrence === "weekly") {
      if (occurrences === 0) {
        const weekdayNames = ((s as WeeklySlot).weekdays ?? []).map(
          (w) => WEEKDAY_FULL_NAMES[w] ?? `#${w}`,
        );
        recurrenceLabel = `Semanalmente (${weekdayNames.join(", ")}) — sem ocorrências no período`;
      } else {
        const maxShownDates = 100;
        const shown = occDates
          .slice(0, maxShownDates)
          .map((d) => `${formatDateBRFromDate(d)} ${WEEKDAY_FULL_NAMES[d.getDay()]}`);
        const extra =
          occDates.length > maxShownDates
            ? `; +${occDates.length - maxShownDates} ...`
            : "";
        recurrenceLabel = `Semanalmente [ ${shown.join("; ")}${extra} ]`;
      }
    }

    const timeFrom = formatTimeString(s.startTime);
    const timeTo = formatTimeString(s.endTime);
    const timeRangeText = invalidTime ? "horário inválido" : `das ${timeFrom} até ${timeTo}`;

    const daysLabel = occurrences === 1 ? "1 dia" : `${occurrences} dias`;
    const durText = formatTimeDuration(durPerOccurrence);
    const totalForSlotText = formatTimeDuration(minutesForSlot);

    slotSummaries.push(
      `${recurrenceLabel} ${timeRangeText} — ${durText} x ${daysLabel} = ${totalForSlotText}`,
    );
  }

  return { slotSummaries, totalMinutes };
}

// Texto do intervalo geral do evento: data única ou "início — fim".
export function computeOverallPeriodLabel(
  startDate: string,
  endDate?: string | null,
): string {
  const start = parseDateLocal(startDate);
  const end = parseDateLocal(endDate ?? startDate);

  if (!start) return "Data inválida";

  return endDate && endDate !== startDate
    ? `${formatDateBRFromDate(start)} — ${formatDateBRFromDate(end!)}`
    : formatDateBRFromDate(start);
}