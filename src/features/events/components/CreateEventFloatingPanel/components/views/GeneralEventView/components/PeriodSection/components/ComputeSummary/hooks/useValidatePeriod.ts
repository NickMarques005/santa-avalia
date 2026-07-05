import {
  EventPeriodSlot,
  SingleSlot,
  WeeklySlot,
} from "@/shared/types/features/period/period.types";
import {
  parseDateLocal,
  isSameCalendarDay,
} from "@/shared/utils/date/dateConverter";
import {
  countWeekdayOccurrences,
  daysBetweenInclusive,
} from "@/shared/utils/date/dateRangeCalculator";
import { parseTimeToMinutes } from "@/shared/utils/date/timeConverter";

type IssueLevel = "error" | "warning";

export interface PeriodValidationIssue {
  level: IssueLevel;
  message: string;
  slotIndex?: number;
  field?: string;
}

/**
 * Valida período + slots e garante cobertura do primeiro dia (erro) e do último dia (warning, quando endDate existe).
 */
export function useValidatePeriod(
  slots: EventPeriodSlot[] = [],
  startDate?: string | null,
  endDate?: string | null,
): PeriodValidationIssue[] {
  const issues: PeriodValidationIssue[] = [];

  // parse das datas (normaliza strings e evita problemas com TZ)
  const start = parseDateLocal(startDate ?? undefined);
  const end = parseDateLocal(
    endDate && String(endDate).trim() ? endDate : (startDate ?? undefined),
  );
  const endExists = !!(endDate && String(endDate).trim() !== "");

  // erro crítico: falta start
  if (!start) {
    issues.push({
      level: "error",
      message: "Data de início inválida ou não informada.",
    });
    return issues;
  }

  // erro crítico: a data de início é menor que a data de hoje
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // meia-noite local de hoje
  if (start.getTime() < today.getTime()) {
    issues.push({
      level: "error",
      message: `Data de início (${start.toLocaleDateString()}) não pode ser anterior à data de hoje (${today.toLocaleDateString()}).`,
    });
    return issues; // bloqueante
  }

  // erro crítico: endDate informada mas inválida
  if (endExists && !end) {
    issues.push({ level: "error", message: "Data de término inválida." });
    return issues;
  }

  // erro se end < start (mas continuar validando para dar contexto)
  if (end && end < start) {
    issues.push({
      level: "error",
      message: "Data de término não pode ser anterior à data de início.",
    });
  }

  // warning se nenhum slot
  if (!Array.isArray(slots) || slots.length === 0) {
    issues.push({
      level: "warning",
      message: "Nenhum horário definido para este período.",
    });
  }

  // helpers -----------------------------------------------------
  const isDateInRange = (d: Date, from: Date, to: Date) =>
    d.getTime() >= from.getTime() && d.getTime() <= to.getTime();

  const slotOccursOnDate = (
    slot: EventPeriodSlot,
    dateToCheck: Date,
  ): boolean => {
    // single
    if (slot.recurrence === "single") {
      const dd = parseDateLocal((slot as SingleSlot).date ?? undefined);
      return !!dd && isSameCalendarDay(dd, dateToCheck);
    }

    // daily
    if (slot.recurrence === "daily") {
      if (end) return isDateInRange(dateToCheck, start, end);
      // no end -> consider it only for the start day
      return isSameCalendarDay(dateToCheck, start);
    }

    // weekly
    if (slot.recurrence === "weekly") {
      const weekdays = (slot as WeeklySlot).weekdays ?? [];
      if (!Array.isArray(weekdays) || weekdays.length === 0) return false;
      // If end exists -> dateToCheck must be inside period and weekday match
      if (end) {
        if (!isDateInRange(dateToCheck, start, end)) return false;
        return weekdays.includes(dateToCheck.getDay());
      }
      // if no end -> treat it as "occurs on start" if weekday matches start
      return (
        isSameCalendarDay(dateToCheck, start) &&
        weekdays.includes(start.getDay())
      );
    }

    // unknown recurrence
    return false;
  };

  // validação por slot (horários, recorrência plausível, e checagens semanais)
  slots.forEach((slot, idx) => {
    // horas válidas
    const st = parseTimeToMinutes(slot.startTime);
    const en = parseTimeToMinutes(slot.endTime);
    if (Number.isNaN(st) || Number.isNaN(en)) {
      issues.push({
        level: "error",
        message: `Horário inválido no horário #${idx + 1}.`,
        slotIndex: idx,
      });
    } else if (st >= en) {
      issues.push({
        level: "error",
        message: `Horário de início deve ser anterior ao horário de fim no horário #${
          idx + 1
        }.`,
        slotIndex: idx,
      });
    }

    // recorrência específica
    if (slot.recurrence === "single") {
      const dd = parseDateLocal((slot as SingleSlot).date ?? undefined);
      if (!dd) {
        issues.push({
          level: "error",
          message: `Data específica inválida no horário #${idx + 1}.`,
          slotIndex: idx,
        });
      } else if (start && end) {
        if (dd < start || dd > end) {
          issues.push({
            level: "error",
            message: `Data do horário #${
              idx + 1
            } (${dd.toLocaleDateString()}) está fora do período do evento.`,
            slotIndex: idx,
          });
        }
      } else if (!end && !isSameCalendarDay(dd, start)) {
        issues.push({
          level: "warning",
          message: `Data do horário #${
            idx + 1
          } não coincide com a data do evento.`,
          slotIndex: idx,
        });
      }
    }

    if (slot.recurrence === "weekly") {
      const weekdays = (slot as WeeklySlot).weekdays ?? [];
      if (!Array.isArray(weekdays) || weekdays.length === 0) {
        issues.push({
          level: "warning",
          message: `Recorrência semanal no horário #${
            idx + 1
          } sem dias selecionados.`,
          slotIndex: idx,
          field: "weekdays",
        });
      } else if (start && end) {
        const totalOccurrences = weekdays.reduce(
          (acc, wd) =>
            typeof wd === "number"
              ? acc + countWeekdayOccurrences(start, end, wd)
              : acc,
          0,
        );
        if (totalOccurrences === 0) {
          issues.push({
            level: "error",
            message: `Nenhum dos dias selecionados para o horário #${
              idx + 1
            } ocorre dentro do período do evento.`,
            slotIndex: idx,
            field: "weekdays",
          });
        } else if (daysBetweenInclusive(start, end) < 7) {
          issues.push({
            level: "warning",
            message: `Período curto (${daysBetweenInclusive(
              start,
              end,
            )} dia(s)). Verifique se a recorrência semanal no horário #${
              idx + 1
            } faz sentido.`,
            slotIndex: idx,
            field: "weekdays",
          });
        }
      } else {
        issues.push({
          level: "warning",
          message: `Recorrência semanal definida no horário #${
            idx + 1
          }, mas o evento não tem data de término — confirme a intenção.`,
          slotIndex: idx,
          field: "weekdays",
        });
      }
    }

    if (
      slot.recurrence !== "single" &&
      slot.recurrence !== "weekly" &&
      slot.recurrence !== "daily"
    ) {
      issues.push({
        level: "error",
        message: `Tipo de recorrência inválido no horário #${idx + 1}.`,
        slotIndex: idx,
      });
    }
  });

  // cobertura do primeiro dia (start) -> deve ser ERRO se não houver
  const coversStart = slots.some((s) => slotOccursOnDate(s, start));
  if (!coversStart) {
    issues.push({
      level: "error",
      message: `Nenhum horário aplica-se ao primeiro dia do evento (${start.toLocaleDateString()}). Adicione um horário para o dia inicial.`,
    });
  }

  // cobertura do último dia (apenas se endDate foi informada pelo usuário)
  if (endExists && end) {
    const coversLast = slots.some((s) => slotOccursOnDate(s, end));
    if (!coversLast) {
      issues.push({
        level: "warning",
        message: `Não há nenhum horário aplicado ao último dia do evento (${end.toLocaleDateString()}). Se quiser que o evento tenha sessão nesse dia, adicione um horário que o cubra.`,
      });
    }
  }

  return issues;
}
