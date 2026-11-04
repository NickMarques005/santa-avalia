import { format, isSameDay, isSameMonth, isSameYear, isValid, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { AcademicEvent } from "@/features/events/types/event.types";

type EventPeriodInput = AcademicEvent["period"];
type EventLocationInput = AcademicEvent["location"];

export const EVENT_DATE_FALLBACK = "Data não definida";
export const EVENT_TIME_FALLBACK = "Horário não configurado";
export const EVENT_LOCATION_FALLBACK = "Local não definido";

const parseDateOnly = (value?: string | null): Date | null => {
  if (!value) return null;
  const date = parseISO(value);
  return isValid(date) ? date : null;
};

/**
 * "12 de novembro de 2026" · "12 a 16 de novembro de 2026" ·
 * "28 de outubro a 2 de novembro de 2026" · "28 de dezembro de 2026 a 2 de janeiro de 2027".
 */
export function getEventDateLabel(period: EventPeriodInput): string {
  const start = parseDateOnly(period?.startDate);
  if (!start) return EVENT_DATE_FALLBACK;

  const end = parseDateOnly(period?.endDate);
  const fullDate = (date: Date) =>
    format(date, "d 'de' MMMM 'de' yyyy", { locale: ptBR });

  if (!end || isSameDay(start, end)) return fullDate(start);

  if (isSameMonth(start, end)) {
    return `${format(start, "d")} a ${fullDate(end)}`;
  }

  if (isSameYear(start, end)) {
    return `${format(start, "d 'de' MMMM", { locale: ptBR })} a ${fullDate(end)}`;
  }

  return `${fullDate(start)} a ${fullDate(end)}`;
}

// "08:00" → "08h" · "08:30" → "08h30"
const formatSlotTime = (time?: string | null): string | null => {
  if (!time) return null;
  const [hours, minutes = "00"] = time.split(":");
  if (!hours) return null;
  return minutes === "00" || minutes === ""
    ? `${hours.padStart(2, "0")}h`
    : `${hours.padStart(2, "0")}h${minutes}`;
};

/**
 * Horário do primeiro slot ("08h às 18h"). Quando há mais slots, soma "+N" — o
 * rótulo não tenta representar todos, só sinaliza que existem outros horários.
 */
export function getEventTimeLabel(period: EventPeriodInput): string {
  const slots = period?.slots ?? [];
  const first = slots[0];
  const start = formatSlotTime(first?.startTime);
  if (!first || !start) return EVENT_TIME_FALLBACK;

  const end = formatSlotTime(first.endTime);
  const label = end ? `${start} às ${end}` : start;

  return slots.length > 1 ? `${label} +${slots.length - 1}` : label;
}

export function getEventLocationLabel(location: EventLocationInput): string {
  return location?.name?.trim() || EVENT_LOCATION_FALLBACK;
}
