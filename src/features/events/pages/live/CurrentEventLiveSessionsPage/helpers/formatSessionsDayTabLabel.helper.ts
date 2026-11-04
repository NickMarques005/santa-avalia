import type { SessionsDayBucket } from "./groupOccurrenceGroupsByDay.helper";

function isSameLocalDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

// "Dia 3 (hoje)" — numeração é o dia do EVENTO (day.dayNumber), não a posição
// na lista: quem só participa do 3º e 4º dia vê "Dia 3" e "Dia 4".
export function formatSessionsDayTabLabel(day: SessionsDayBucket, now: Date): string {
  const isToday = isSameLocalDay(day.date, now);
  return `Dia ${day.dayNumber}${isToday ? " (hoje)" : ""}`;
}

// "12/08/2025" — subtítulo da aba, sempre a data cheia.
export function formatSessionsDayTabDate(day: SessionsDayBucket): string {
  const d = day.date;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

export default formatSessionsDayTabLabel;
