// syncSlotsWithPeriodDates.ts
// Mantém os horários de data única ("single") coerentes quando o usuário muda a data de início/término do período.
// Sem isso, trocar o início do evento deixava os horários na data antiga e a validação acusava "fora do período".

import { EventPeriodSlot } from "@/shared/types/features/period/period.types";

export interface PeriodDates {
  start?: string | null;
  end?: string | null;
}

const isEmpty = (value?: string | null): value is null | undefined | "" => !value;

// Regras (datas "YYYY-MM-DD"; comparação por string):
// - evento de um dia: todo horário "single" acompanha a data do evento;
// - vários dias: horário que estava no primeiro/último dia acompanha o novo primeiro/último dia e os demais são
//   mantidos, só "puxados" para dentro do período se ficaram fora;
// - desligar "mais de um dia" (término some, início igual) fica com o cleanup próprio do toggle, que remove os horários.
// Devolve o MESMO array quando nada muda.
export function syncSlotsWithPeriodDates(
  slots: EventPeriodSlot[],
  prev: PeriodDates,
  next: PeriodDates,
): EventPeriodSlot[] {
  if (isEmpty(prev.start) || isEmpty(next.start)) return slots;
  if (prev.start === next.start && (prev.end ?? "") === (next.end ?? "")) return slots;
  if (isEmpty(next.end) && !isEmpty(prev.end) && prev.start === next.start) return slots;

  const start = next.start;
  const end = !isEmpty(next.end) && next.end > start ? next.end : start;
  const singleDay = end === start;

  const resolveDate = (date: string): string => {
    if (singleDay) return start;
    let result = date;
    if (date === prev.start) result = start;
    else if (!isEmpty(prev.end) && date === prev.end) result = end;
    if (result < start) return start;
    if (result > end) return end;
    return result;
  };

  let changed = false;
  const result = slots.map((slot) => {
    if (slot.recurrence !== "single" || isEmpty(slot.date)) return slot;
    const date = resolveDate(slot.date);
    if (date === slot.date) return slot;
    changed = true;
    return { ...slot, date };
  });

  return changed ? result : slots;
}
