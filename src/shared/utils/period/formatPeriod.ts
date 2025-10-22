// src/.../utils/formatPeriod.ts
/**
 * Helpers para manipular EventPeriod / slots e gerar labels legíveis.
 *
 * Observações:
 * - Suporta Single/Daily/Weekly conforme sua tipagem.
 * - Datas esperadas: "YYYY-MM-DD"
 * - Horários esperados: "HH:mm"
 * - Não realiza conversões de timezone (opcional: date-fns-tz se precisar)
 */

import type {
  EventPeriod,
  EventPeriodSlot,
  SingleSlot,
  DailySlot,
  WeeklySlot,
  Occurrence,
  DateString,
} from "@/shared/types/features/period/period.types"; // ajuste path conforme sua árvore

export type PeriodCountResult = {
  count: number;
  isTruncated: boolean;
  occurrencesSample: Occurrence[];
};

/* -------------------------
   Utilitários de data simples
   (mantemos tudo em local time para preview)
   ------------------------- */
function parseDateYMD(d: DateString): Date {
  // "YYYY-MM-DD" -> Date at local midnight
  return new Date(`${d}T00:00:00`);
}

function formatDateYMD(d: Date): DateString {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function addDays(d: Date, days: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}

function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (24 * 60 * 60 * 1000));
}

function normalizeWeekday(n: number) {
  return ((n % 7) + 7) % 7; // garante 0..6
}

function dateIsBetweenInclusive(target: Date, start?: Date, end?: Date) {
  if (!start && !end) return true;
  if (start && target < start) return false;
  if (end && target > end) return false;
  return true;
}

/* -------------------------
   expandSlotDates
   - expande um slot para uma lista de datas "YYYY-MM-DD"
   - respeita effectiveStart/End, excludedDates, includedDates
   - para períodos abertos usa maxDaysLimit (evita loops)
   ------------------------- */
export function expandSlotDates(
  slot: EventPeriodSlot,
  periodStart: Date,
  periodEnd?: Date | null,
  periodExcludedDates: DateString[] = [],
  options?: { maxDaysLimit?: number }
): { dates: DateString[]; isTruncated: boolean } {
  const maxDaysLimit = options?.maxDaysLimit ?? 365;
  const out = new Set<string>();
  let isTruncated = false;

  const slotExcluded = new Set((slot.excludedDates ?? []).map((d) => d));
  const periodExcluded = new Set((periodExcludedDates ?? []).map((d) => d));

  const effStart = slot.effectiveStartDate ? parseDateYMD(slot.effectiveStartDate) : periodStart;
  const effEnd = slot.effectiveEndDate ? parseDateYMD(slot.effectiveEndDate) : periodEnd ?? null;

  const rangeStart = periodStart > effStart ? periodStart : effStart;
  let rangeEnd: Date | null;

  if (!periodEnd && !effEnd) {
    // período completamente aberto => limitamos
    rangeEnd = addDays(rangeStart, maxDaysLimit);
    isTruncated = true;
  } else if (periodEnd && effEnd) {
    rangeEnd = periodEnd < effEnd ? periodEnd : effEnd;
  } else if (periodEnd && !effEnd) {
    rangeEnd = periodEnd;
  } else {
    // !periodEnd && effEnd
    rangeEnd = effEnd!;
  }

  const tryAddDate = (d: Date) => {
    const ds = formatDateYMD(d);
    if (slotExcluded.has(ds)) return;
    if (periodExcluded.has(ds)) return;
    out.add(ds);
  };

  // SINGLE
  if (slot.recurrence === "single") {
    const single = slot as SingleSlot;
    const d = parseDateYMD(single.date);
    if (dateIsBetweenInclusive(d, rangeStart, rangeEnd ?? undefined)) tryAddDate(d);
  }

  // DAILY
  else if (slot.recurrence === "daily") {
    const daily = slot as DailySlot;
    const interval = daily.interval && daily.interval > 1 ? Math.max(1, Math.floor(daily.interval)) : 1;
    const start = rangeStart;
    const end = rangeEnd ?? addDays(start, maxDaysLimit);
    const weekdays = daily.weekdays ? daily.weekdays.map(normalizeWeekday) : undefined;

    const totalDays = daysBetween(start, end);
    const cap = Math.min(totalDays + 1, maxDaysLimit + 1);

    for (let i = 0; i <= cap; i++) {
      if (i % interval !== 0) continue;
      const cur = addDays(start, i);
      if (weekdays && weekdays.length) {
        if (!weekdays.includes(cur.getDay())) continue;
      }
      tryAddDate(cur);
    }

    if (totalDays > maxDaysLimit) isTruncated = true;
  }

  // WEEKLY
  else if (slot.recurrence === "weekly") {
    const weekly = slot as WeeklySlot;
    const interval = weekly.interval && weekly.interval > 1 ? Math.max(1, Math.floor(weekly.interval)) : 1;
    const weekdays = weekly.weekdays.map(normalizeWeekday);
    const start = rangeStart;
    const end = rangeEnd ?? addDays(start, maxDaysLimit);

    const totalDays = daysBetween(start, end);
    const maxWeeks = Math.ceil((totalDays + 1) / 7);
    const capWeeks = Math.min(maxWeeks, Math.ceil(maxDaysLimit / 7) + 1);

    for (let w = 0; w < capWeeks; w++) {
      const weekBase = addDays(start, w * 7 * interval);
      for (const wd of weekdays) {
        const delta = (wd - weekBase.getDay() + 7) % 7;
        const cur = addDays(weekBase, delta);
        if (cur < start || cur > end) continue;
        tryAddDate(cur);
      }
    }

    if (maxWeeks > capWeeks) isTruncated = true;
  }

  // includedDates => força inclusão (se estiver dentro do período global)
  for (const d of slot.includedDates ?? []) {
    const pd = parseDateYMD(d);
    if (dateIsBetweenInclusive(pd, periodStart, periodEnd ?? undefined)) {
      if (!slotExcluded.has(d) && !periodExcluded.has(d)) out.add(d);
    }
  }

  const arr = Array.from(out).sort();
  return { dates: arr, isTruncated };
}

/* -------------------------
   countOccurrencesForPeriod
   - gera um número total e uma amostra de ocorrências (minimais)
   - cada ocorrência tem startsAt/endsAt no formato "YYYY-MM-DDTHH:mm:00"
   - não converte timezone (apenas replica slot.timezone ou period.timezone)
   ------------------------- */
export function countOccurrencesForPeriod(
  period?: EventPeriod | null,
  opts?: { maxDaysLimit?: number; maxSample?: number }
): PeriodCountResult {
  if (!period) return { count: 0, isTruncated: false, occurrencesSample: [] };
  const maxDaysLimit = opts?.maxDaysLimit ?? 365;
  const maxSample = opts?.maxSample ?? 12;

  const periodStart = parseDateYMD(period.startDate);
  const periodEnd = period.endDate ? parseDateYMD(period.endDate) : null;
  const periodExcludedDates = period.excludedDates ?? [];

  const all: { key: string; occ: Occurrence }[] = [];
  let truncated = false;

  for (const slot of period.slots ?? []) {
    const { dates, isTruncated } = expandSlotDates(slot, periodStart, periodEnd, periodExcludedDates, { maxDaysLimit });
    if (isTruncated) truncated = true;

    for (const d of dates) {
      const startsAt = `${d}T${(slot.startTime ?? "00:00").padEnd(5, "0")}:00`;
      const endsAt = `${d}T${(slot.endTime ?? "00:00").padEnd(5, "0")}:00`;
      const key = `${slot.id ?? "slot"}|${startsAt}`;

      all.push({
        key,
        occ: {
          id: key,
          slotId: slot.id ?? null,
          startsAt,
          endsAt,
          timezone: slot.timezone ?? period.timezone,
          meta: slot.meta ?? null,
        } as Occurrence,
      });
    }
  }

  // dedupe por key e ordenar
  const map = new Map<string, Occurrence>();
  for (const { key, occ } of all) {
    if (!map.has(key)) map.set(key, occ);
  }

  const occurrences = Array.from(map.values()).sort((a, b) => (a.startsAt > b.startsAt ? 1 : -1));
  const sample = occurrences.slice(0, maxSample);
  return {
    count: occurrences.length,
    isTruncated: truncated,
    occurrencesSample: sample,
  };
}

/* -------------------------
   formatEventPeriod
   - label legível em pt-BR
   - opcionalmente acrescenta contagem de slots
   ------------------------- */
export function formatEventPeriod(
  period?: EventPeriod | null,
  opts?: { showSlotsHint?: boolean }
) {
  if (!period) return undefined;

  const { startDate, endDate, slots } = period;

  // validações iniciais
  if (!startDate) return undefined; // sem início não faz sentido

  const s = parseDateYMD(startDate);
  if (!s || isNaN(s.getTime())) return undefined; // inválido

  const e = endDate ? parseDateYMD(endDate) : null;

  const locale = "pt-BR";
  const fmt = (d: Date) =>
    d.toLocaleDateString(locale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  let text = "";
  if (!e || isNaN(e.getTime())) {
    text = `A partir de ${fmt(s)}`;
  } else if (formatDateYMD(s) === formatDateYMD(e)) {
    text = fmt(s);
  } else {
    text = `${fmt(s)} — ${fmt(e)}`;
  }

  if (opts?.showSlotsHint) {
    const slotsCount = slots?.length ?? 0;
    text = `${text} · ${slotsCount} slot${slotsCount === 1 ? "" : "s"}`;
  }

  return text;
}