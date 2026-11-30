import type { SessionsDayBucket } from "./groupOccurrenceGroupsByDay.helper";

// Prioridade de seleção automática do dia ao abrir a página: dia com alguma
// sessão "active" agora > dia de hoje (mesmo sem sessão ativa nele) > próximo
// dia futuro mais próximo > último dia (evento inteiro já encerrado).
export function resolveDefaultSessionDayIndex(days: SessionsDayBucket[], now: Date): number {
  if (days.length === 0) return 0;

  const activeIdx = days.findIndex((day) => day.groups.some((g) => g.temporalState === "active"));
  if (activeIdx !== -1) return activeIdx;

  const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const todayIdx = days.findIndex((day) => day.dateKey === todayKey);
  if (todayIdx !== -1) return todayIdx;

  const futureIdx = days.findIndex((day) => day.date.getTime() > now.getTime());
  if (futureIdx !== -1) return futureIdx;

  return days.length - 1;
}

export default resolveDefaultSessionDayIndex;
