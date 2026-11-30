import type {
  EventPeriod,
  EventPeriodSlot,
} from "@/shared/types/features/period/period.types";
import { expandSlotDates } from "@/shared/utils/period/formatPeriod";
import { formatDateCustom, parseDateSafe } from "@/shared/utils/date/formatDate";

/** Uma sessão num dia concreto (slots recorrentes viram uma ocorrência por dia). */
export interface ScheduleOccurrence {
  key: string;
  date: string; // YYYY-MM-DD
  slot: EventPeriodSlot;
}

export interface ScheduleDay {
  date: string;
  occurrences: ScheduleOccurrence[];
}

/** Ocorrências do período em ordem de data e horário. */
export const buildScheduleOccurrences = (
  period: EventPeriod,
): ScheduleOccurrence[] => {
  if (!period.startDate || !period.slots?.length) return [];

  const start = parseDateSafe(period.startDate);
  // endDate nulo = evento de um dia; sem isso o expand trataria como período aberto.
  const end = parseDateSafe(period.endDate ?? period.startDate);

  return period.slots
    .flatMap((slot) =>
      expandSlotDates(slot, start, end, period.excludedDates ?? []).dates.map(
        (date) => ({ key: `${slot.id}-${date}`, date, slot }),
      ),
    )
    .sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        a.slot.startTime.localeCompare(b.slot.startTime),
    );
};

/** Agrupa ocorrências consecutivas do mesmo dia (entrada já ordenada). */
export const groupByDay = (items: ScheduleOccurrence[]): ScheduleDay[] =>
  items.reduce<ScheduleDay[]>((days, item) => {
    const last = days[days.length - 1];
    if (last?.date === item.date) last.occurrences.push(item);
    else days.push({ date: item.date, occurrences: [item] });
    return days;
  }, []);

/** Primeiro início e último término de um dia ("HH:mm"), ou null sem sessões. */
export const getDayTimeBounds = (
  items: ScheduleOccurrence[],
  date: string,
): { start: string; end: string } | null => {
  const ofDay = items.filter((i) => i.date === date);
  if (!ofDay.length) return null;
  return {
    start: ofDay.reduce((min, i) => (i.slot.startTime < min ? i.slot.startTime : min), "99:99"),
    end: ofDay.reduce((max, i) => (i.slot.endTime > max ? i.slot.endTime : max), "00:00"),
  };
};

/** Minutos entre dois "HH:mm" do mesmo dia. */
export const minutesBetween = (start: string, end: string): number => {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return eh * 60 + em - (sh * 60 + sm);
};

/** "12h", "1h30min", "45min". */
export const formatMinutes = (total: number): string => {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (!h) return `${m}min`;
  return m ? `${h}h${m}min` : `${h}h`;
};

/** "27/11/26 (sexta)". */
export const formatDayHeader = (date: string): string => {
  const weekday = formatDateCustom(date, "EEEE").split("-")[0];
  return `${formatDateCustom(date, "dd/MM/yy")} (${weekday})`;
};
