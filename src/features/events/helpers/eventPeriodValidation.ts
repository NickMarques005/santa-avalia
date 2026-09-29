// src/shared/utils/validation/period/validatePeriod.ts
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

// Validação de domínio do período — cobertura de slots, recorrência plausível
// e coerência de datas. Não depende de hooks do React: pode ser chamada tanto
// de dentro de um componente (via useValidatePeriod abaixo) quanto de fora,
// como em handlers de submit (ex: useEventCreationValidation).
// O schema Zod (periodSchema) valida forma (datas parseáveis, endDate >= startDate);
// esta função valida semântica de negócio (os slots realmente cobrem o evento?),
// que não é prática de expressar em superRefine sem perder legibilidade.
export function validateEventPeriod(
  slots: EventPeriodSlot[] = [],
  startDate?: string | null,
  endDate?: string | null,
): PeriodValidationIssue[] {
  const issues: PeriodValidationIssue[] = [];

  // Período é opcional (pode ser definido depois) — se nada foi preenchido
  // (sem startDate, sem endDate, sem slots), não há o que validar. Só passa a
  // validar de verdade a partir do momento em que o usuário começa a
  // preencher algo (ex: slots sem startDate continua sendo erro real).
  const hasStartDate = !!(startDate && String(startDate).trim());
  const hasEndDate = !!(endDate && String(endDate).trim());
  const hasSlots = Array.isArray(slots) && slots.length > 0;
  if (!hasStartDate && !hasEndDate && !hasSlots) {
    return issues;
  }

  const start = parseDateLocal(startDate ?? undefined);
  const end = parseDateLocal(
    endDate && String(endDate).trim() ? endDate : (startDate ?? undefined),
  );
  const endExists = !!(endDate && String(endDate).trim() !== "");

  if (!start) {
    issues.push({
      level: "error",
      message: "Data de início inválida ou não informada.",
    });
    return issues;
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (start.getTime() < today.getTime()) {
    issues.push({
      level: "error",
      message: `Data de início (${start.toLocaleDateString()}) não pode ser anterior à data de hoje (${today.toLocaleDateString()}).`,
    });
    return issues;
  }

  if (endExists && !end) {
    issues.push({ level: "error", message: "Data de término inválida." });
    return issues;
  }

  if (end && end < start) {
    issues.push({
      level: "error",
      message: "Data de término não pode ser anterior à data de início.",
    });
  }

  if (!Array.isArray(slots) || slots.length === 0) {
    issues.push({
      level: "warning",
      message: "Nenhum horário definido para este período.",
    });
  }

  const isDateInRange = (d: Date, from: Date, to: Date) =>
    d.getTime() >= from.getTime() && d.getTime() <= to.getTime();

  // Interseção da janela do período com a vigência própria do slot
  // (effectiveStartDate/effectiveEndDate) — sem isso, um slot daily/weekly
  // cuja vigência termina antes do fim do período seria contado como
  // "cobrindo" o último dia do evento, gerando falso-negativo no warning
  // de coversLast.
  const effectiveWindow = (slot: EventPeriodSlot, from: Date, to: Date) => {
    const effStart = slot.effectiveStartDate
      ? parseDateLocal(slot.effectiveStartDate)
      : null;
    const effEnd = slot.effectiveEndDate
      ? parseDateLocal(slot.effectiveEndDate)
      : null;
    const windowStart = effStart && effStart > from ? effStart : from;
    const windowEnd = effEnd && effEnd < to ? effEnd : to;
    return { windowStart, windowEnd };
  };

  const slotOccursOnDate = (
    slot: EventPeriodSlot,
    dateToCheck: Date,
  ): boolean => {
    if (slot.recurrence === "single") {
      const dd = parseDateLocal((slot as SingleSlot).date ?? undefined);
      return !!dd && isSameCalendarDay(dd, dateToCheck);
    }

    if (slot.recurrence === "daily") {
      if (end) {
        const { windowStart, windowEnd } = effectiveWindow(slot, start, end);
        return isDateInRange(dateToCheck, windowStart, windowEnd);
      }
      return isSameCalendarDay(dateToCheck, start);
    }

    if (slot.recurrence === "weekly") {
      const weekdays = (slot as WeeklySlot).weekdays ?? [];
      if (!Array.isArray(weekdays) || weekdays.length === 0) return false;
      if (end) {
        const { windowStart, windowEnd } = effectiveWindow(slot, start, end);
        if (!isDateInRange(dateToCheck, windowStart, windowEnd)) return false;
        return weekdays.includes(dateToCheck.getDay());
      }
      return (
        isSameCalendarDay(dateToCheck, start) &&
        weekdays.includes(start.getDay())
      );
    }

    return false;
  };

  slots.forEach((slot, idx) => {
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

  const coversStart = slots.some((s) => slotOccursOnDate(s, start));
  if (!coversStart) {
    issues.push({
      level: "error",
      message: `Nenhum horário aplica-se ao primeiro dia do evento (${start.toLocaleDateString()}). Adicione um horário para o dia inicial.`,
    });
  }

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