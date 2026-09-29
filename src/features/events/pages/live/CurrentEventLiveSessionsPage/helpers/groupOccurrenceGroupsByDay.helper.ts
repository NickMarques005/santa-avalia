import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

export interface SessionsDayBucket {
  dateKey: string; // "yyyy-MM-dd" local, chave de agrupamento
  date: Date; // meia-noite local do dia (só a parte de data importa)
  groups: OccurrenceEvaluationGroup[];
}

function toDateKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Agrupa as sessões (Occurrence) por dia LOCAL de início — a régua/timeline é
// por dia, então cada grupo vira uma aba "Dia N". Sessões dentro de cada dia
// saem ordenadas por horário de início.
export function groupOccurrenceGroupsByDay(groups: OccurrenceEvaluationGroup[]): SessionsDayBucket[] {
  const buckets = new Map<string, SessionsDayBucket>();

  for (const group of groups) {
    const key = toDateKey(group.occurrence.startsAt);
    const existing = buckets.get(key);
    if (existing) {
      existing.groups.push(group);
      continue;
    }
    const start = new Date(group.occurrence.startsAt);
    buckets.set(key, {
      dateKey: key,
      date: new Date(start.getFullYear(), start.getMonth(), start.getDate()),
      groups: [group],
    });
  }

  return [...buckets.values()]
    .map((bucket) => ({
      ...bucket,
      groups: [...bucket.groups].sort(
        (a, b) => Date.parse(a.occurrence.startsAt) - Date.parse(b.occurrence.startsAt),
      ),
    }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

export default groupOccurrenceGroupsByDay;
