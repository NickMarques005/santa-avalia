import {
  formatDateCustom,
  parseDateSafe,
} from "@/shared/utils/date/formatDate";

const MS_PER_DAY = 86_400_000;

export type PeriodPhase = "upcoming" | "ongoing" | "finished";

export interface PeriodSummaryData {
  totalDays: number;
  rangeLabel: string;
  businessDays: number;
  weekendDays: number;
  phase: PeriodPhase;
  statusLabel: string;
  // Só faz sentido quando phase === "ongoing"
  currentDay: number;
  progress: number;
}

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

// Math.round absorve a hora perdida/ganha na virada do horário de verão
const diffInDays = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);

const plural = (n: number, singular: string, pluralForm: string) =>
  `${n} ${n === 1 ? singular : pluralForm}`;

// Date-only local (toISOString converteria para UTC e poderia voltar 1 dia)
const toLocalIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const fmt = (d: Date, pattern: string) =>
  formatDateCustom(toLocalIso(d), pattern);

// "12 a 16 de outubro de 2026" | "28 de setembro a 2 de outubro de 2026" | range entre anos
const buildRangeLabel = (start: Date, end: Date): string => {
  const full = "d 'de' MMMM 'de' yyyy";
  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = sameYear && start.getMonth() === end.getMonth();

  if (start.getTime() === end.getTime()) return fmt(start, full);
  if (sameMonth) return `${fmt(start, "d")} a ${fmt(end, full)}`;
  if (sameYear) return `${fmt(start, "d 'de' MMMM")} a ${fmt(end, full)}`;
  return `${fmt(start, full)} a ${fmt(end, full)}`;
};

export const buildPeriodSummary = (
  startDate: string,
  endDate?: string | null,
  now: Date = new Date(),
): PeriodSummaryData => {
  const start = startOfDay(parseDateSafe(startDate));
  const rawEnd = endDate ? startOfDay(parseDateSafe(endDate)) : start;
  // Protege contra dados invertidos (fim antes do início)
  const end = rawEnd.getTime() < start.getTime() ? start : rawEnd;
  const today = startOfDay(now);

  const totalDays = diffInDays(start, end) + 1;

  let weekendDays = 0;
  for (let i = 0; i < totalDays; i++) {
    const weekday = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + i,
    ).getDay();
    if (weekday === 0 || weekday === 6) weekendDays++;
  }

  const untilStart = diffInDays(today, start);
  const sinceEnd = diffInDays(end, today);

  let phase: PeriodPhase = "ongoing";
  let statusLabel = "Em andamento";
  let currentDay = 0;

  if (untilStart > 0) {
    phase = "upcoming";
    statusLabel =
      untilStart === 1
        ? "Começa amanhã"
        : `Começa em ${plural(untilStart, "dia", "dias")}`;
  } else if (sinceEnd > 0) {
    phase = "finished";
    statusLabel =
      sinceEnd === 1
        ? "Encerrou ontem"
        : `Encerrado há ${plural(sinceEnd, "dia", "dias")}`;
  } else {
    currentDay = diffInDays(start, today) + 1;
    if (currentDay === 1 && totalDays > 1) statusLabel = "Começa hoje";
    else if (currentDay === totalDays && totalDays > 1)
      statusLabel = "Último dia";
  }

  return {
    totalDays,
    rangeLabel: buildRangeLabel(start, end),
    businessDays: totalDays - weekendDays,
    weekendDays,
    phase,
    statusLabel,
    currentDay,
    progress: phase === "ongoing" ? (currentDay / totalDays) * 100 : 0,
  };
};
