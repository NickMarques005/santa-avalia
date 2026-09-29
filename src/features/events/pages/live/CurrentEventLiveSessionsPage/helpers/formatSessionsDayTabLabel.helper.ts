import type { SessionsDayBucket } from "./groupOccurrenceGroupsByDay.helper";

function isSameLocalDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

// "Dia 1 (hoje)" / "Dia 2" — numeração é a posição do dia na lista já
// ordenada (não o dia da semana/mês), como no design de referência.
export function formatSessionsDayTabLabel(day: SessionsDayBucket, index: number, now: Date): string {
  const isToday = isSameLocalDay(day.date, now);
  return `Dia ${index + 1}${isToday ? " (hoje)" : ""}`;
}

// "12/08/2025" — subtítulo da aba, sempre a data cheia.
export function formatSessionsDayTabDate(day: SessionsDayBucket): string {
  const d = day.date;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

export default formatSessionsDayTabLabel;
