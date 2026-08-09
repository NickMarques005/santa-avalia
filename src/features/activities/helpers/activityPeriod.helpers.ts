import {
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  addMonths,
  addDays,
  addWeeks,
  addYears,
  isSameDay,
  isSameWeek,
  isSameMonth,
  isSameYear,
} from "date-fns";
import { ActivityPeriodUnit } from "../constants/activity-period-unit.options";

/**
 * Calcula o intervalo [início, fim] de calendário de uma unidade de
 * unidade de período ancorada em anchorDate. "day" = o dia inteiro de anchorDate,
 * "week" = domingo a sábado da semana de anchorDate, etc.
 */
export function resolvePeriodUnitInterval(
  periodUnit: ActivityPeriodUnit,
  anchorDate: Date,
): { start: Date; end: Date } {
  switch (periodUnit) {
    case "day":
      return { start: startOfDay(anchorDate), end: endOfDay(anchorDate) };
    case "week":
      return {
        start: startOfWeek(anchorDate, { weekStartsOn: 0 }),
        end: endOfWeek(anchorDate, { weekStartsOn: 0 }),
      };
    case "month":
      return { start: startOfMonth(anchorDate), end: endOfMonth(anchorDate) };
    case "semester": {
      // date-fns não tem unidade de semestre nativa; calcula manualmente
      // o bloco de 6 meses (jan-jun ou jul-dez) que contém anchorDate.
      const semesterStartMonth = anchorDate.getMonth() < 6 ? 0 : 6;
      const start = startOfMonth(new Date(anchorDate.getFullYear(), semesterStartMonth, 1));
      const end = endOfMonth(addMonths(start, 5));
      return { start, end };
    }
    case "year":
      return { start: startOfYear(anchorDate), end: endOfYear(anchorDate) };
  }
}

/**
 * Anda a âncora uma unidade de unidade de período pra frente/trás.
 */
export function stepAnchorDate(
  date: Date,
  periodUnit: ActivityPeriodUnit,
  direction: 1 | -1,
): Date {
  switch (periodUnit) {
    case "day":
      return addDays(date, direction);
    case "week":
      return addWeeks(date, direction);
    case "month":
      return addMonths(date, direction);
    case "semester":
      return addMonths(date, direction * 6);
    case "year":
      return addYears(date, direction);
  }
}

/**
 * true quando anchorDate está na mesma unidade de unidade de período que agora
 * (ex: mesma semana, mesmo mês) — usado pra decidir se mostra o botão "Hoje".
 */
export function isAnchorOnCurrentPeriod(
  date: Date,
  periodUnit: ActivityPeriodUnit,
): boolean {
  const now = new Date();
  switch (periodUnit) {
    case "day":
      return isSameDay(date, now);
    case "week":
      return isSameWeek(date, now, { weekStartsOn: 0 });
    case "month":
      return isSameMonth(date, now);
    case "semester": {
      const sameYear = isSameYear(date, now);
      const sameHalf = Math.floor(date.getMonth() / 6) === Math.floor(now.getMonth() / 6);
      return sameYear && sameHalf;
    }
    case "year":
      return isSameYear(date, now);
  }
}