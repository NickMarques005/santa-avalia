import { addDays, addMonths, format, parseISO, startOfMonth, startOfWeek } from "date-fns";

export interface CalendarDay {
  key: string; // yyyy-MM-dd
  day: number;
  inMonth: boolean;
}

export interface PeriodSegment {
  startCol: number;
  endCol: number;
  // pontas arredondadas so no inicio e no fim reais do periodo
  isStart: boolean;
  isEnd: boolean;
}

export const toDayKey = (date: Date) => format(date, "yyyy-MM-dd");

// Dia (yyyy-MM-dd) de um instante no fuso do EVENTO — o dia da sessao nao muda com o fuso do navegador.
export function sessionDayKey(iso: string, timezone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(iso));
}

// Grade fixa 6x7 comecando no domingo.
export function buildMonthGrid(month: Date): CalendarDay[][] {
  const first = startOfMonth(month);
  const gridStart = startOfWeek(first, { weekStartsOn: 0 });
  return Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, col) => {
      const date = addDays(gridStart, week * 7 + col);
      return { key: toDayKey(date), day: date.getDate(), inMonth: date.getMonth() === first.getMonth() };
    }),
  );
}

// Dias (yyyy-MM-dd) da primeira e da ultima celula — a faixa buscada/exibida inclui a folga das semanas.
export function getGridRange(weeks: CalendarDay[][]): { startKey: string; endKey: string } {
  return { startKey: weeks[0][0].key, endKey: weeks[weeks.length - 1][6].key };
}

// Dias prorrogados: do dia seguinte ao fim do periodo ate o dia do fim estendido (null sem prorrogacao em dias).
export function getExtensionRange(periodEndKey?: string, extendedEndKey?: string | null) {
  if (!periodEndKey || !extendedEndKey || extendedEndKey <= periodEndKey) return null;
  return { startKey: toDayKey(addDays(parseISO(periodEndKey), 1)), endKey: extendedEndKey };
}

export function getPeriodSegment(week: CalendarDay[], startKey?: string, endKey?: string): PeriodSegment | null {
  if (!startKey || !endKey) return null;
  const cols = week.map((d, i) => (d.key >= startKey && d.key <= endKey ? i : -1)).filter((i) => i >= 0);
  if (cols.length === 0) return null;
  const startCol = cols[0];
  const endCol = cols[cols.length - 1];
  return { startCol, endCol, isStart: week[startCol].key === startKey, isEnd: week[endCol].key === endKey };
}

export const shiftMonth = (month: Date, delta: number) => startOfMonth(addMonths(month, delta));
