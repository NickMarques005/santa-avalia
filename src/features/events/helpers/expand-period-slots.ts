import type {
  EventPeriod,
  EventPeriodSlot,
  SingleSlot,
  DailySlot,
  WeeklySlot,
} from "@/shared/types/features/period/period.types";

export interface SlotOccurrence {
  startTime: string;
  endTime: string;
  title?: string;
}

export interface DayOccurrences {
  /** YYYY-MM-DD */
  date: string;
  slots: SlotOccurrence[];
  /** Dia que só existe por causa da prorrogação do evento (não vem de `expandPeriodSlots`). */
  isExtension?: boolean;
}

function parseDate(iso: string): Date {
  return new Date(iso + "T00:00:00");
}

function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function eachDayBetween(start: Date, end: Date): Date[] {
  const days: Date[] = [];
  const cur = new Date(start);
  while (cur <= end) {
    days.push(new Date(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return days;
}

function isExcluded(date: Date, excludedDates?: string[] | null): boolean {
  if (!excludedDates?.length) return false;
  const iso = toISO(date);
  return excludedDates.includes(iso);
}

function occurrenceFromSlot(slot: EventPeriodSlot): SlotOccurrence {
  return {
    startTime: slot.startTime,
    endTime: slot.endTime,
    title: slot.meta?.title ?? undefined,
  };
}

function expandSingle(
  slot: SingleSlot,
  periodExcluded?: string[]
): Map<string, SlotOccurrence[]> {
  const result = new Map<string, SlotOccurrence[]>();
  const d = parseDate(slot.date);
  if (isExcluded(d, slot.excludedDates) || isExcluded(d, periodExcluded)) {
    return result;
  }
  result.set(slot.date, [occurrenceFromSlot(slot)]);
  return result;
}

function expandDaily(
  slot: DailySlot,
  periodStart: Date,
  periodEnd: Date,
  periodExcluded?: string[]
): Map<string, SlotOccurrence[]> {
  const result = new Map<string, SlotOccurrence[]>();
  const effectiveStart = slot.effectiveStartDate
    ? new Date(Math.max(parseDate(slot.effectiveStartDate).getTime(), periodStart.getTime()))
    : periodStart;
  const effectiveEnd = slot.effectiveEndDate
    ? new Date(Math.min(parseDate(slot.effectiveEndDate).getTime(), periodEnd.getTime()))
    : periodEnd;

  const interval = slot.interval ?? 1;
  const days = eachDayBetween(effectiveStart, effectiveEnd);

  days.forEach((d, i) => {
    if (i % interval !== 0) return;
    if (slot.weekdays?.length && !slot.weekdays.includes(d.getDay())) return;
    if (isExcluded(d, slot.excludedDates) || isExcluded(d, periodExcluded)) return;
    const iso = toISO(d);
    const existing = result.get(iso) ?? [];
    result.set(iso, [...existing, occurrenceFromSlot(slot)]);
  });

  // included dates outside the rule
  slot.includedDates?.forEach((iso) => {
    const d = parseDate(iso);
    if (isExcluded(d, slot.excludedDates) || isExcluded(d, periodExcluded)) return;
    const existing = result.get(iso) ?? [];
    result.set(iso, [...existing, occurrenceFromSlot(slot)]);
  });

  return result;
}

function expandWeekly(
  slot: WeeklySlot,
  periodStart: Date,
  periodEnd: Date,
  periodExcluded?: string[]
): Map<string, SlotOccurrence[]> {
  // WeeklySlot is a DailySlot with mandatory weekdays and default interval=1
  return expandDaily(
    { ...slot, recurrence: "daily" } as unknown as DailySlot,
    periodStart,
    periodEnd,
    periodExcluded
  );
}

export function expandPeriodSlots(period: EventPeriod): DayOccurrences[] {
  if (!period.startDate) return [];

  const periodStart = parseDate(period.startDate);
  const periodEnd = period.endDate ? parseDate(period.endDate) : periodStart;
  const periodExcluded = period.excludedDates;

  const merged = new Map<string, SlotOccurrence[]>();

  const merge = (incoming: Map<string, SlotOccurrence[]>) => {
    incoming.forEach((occs, date) => {
      const existing = merged.get(date) ?? [];
      merged.set(date, [...existing, ...occs]);
    });
  };

  for (const slot of period.slots) {
    if (slot.recurrence === "single") {
      merge(expandSingle(slot as SingleSlot, periodExcluded));
    } else if (slot.recurrence === "daily") {
      merge(expandDaily(slot as DailySlot, periodStart, periodEnd, periodExcluded));
    } else if (slot.recurrence === "weekly") {
      merge(expandWeekly(slot as WeeklySlot, periodStart, periodEnd, periodExcluded));
    }
  }

  return Array.from(merged.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, slots]) => ({ date, slots }));
}