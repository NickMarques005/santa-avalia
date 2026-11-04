import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

export interface SessionsDayBucket {
  dateKey: string; // "yyyy-MM-dd" local, chave de agrupamento
  date: Date; // meia-noite local do dia (só a parte de data importa)
  dayNumber: number; // "Dia N" do EVENTO (1 = primeiro dia do evento, não da lista)
  groups: OccurrenceEvaluationGroup[];
}

// Base da numeração "Dia N": primeiro dia do evento ("yyyy-MM-dd") e as datas
// excluídas do cronograma (não contam como dia do evento).
export interface EventDayBase {
  startKey: string | null;
  excludedDateKeys: string[];
}

function toDateKey(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const DAY_MS = 86_400_000;

// UTC puro: diferença em dias sem sofrer com virada de horário de verão.
function keyToDayCount(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y, m - 1, d) / DAY_MS;
}

// "Dia N" conta a partir do primeiro dia do evento, não da lista de dias com
// sessões — no escopo "Minhas" o usuário pode só participar do 3º e 4º dia, e
// eles não podem virar "Dia 1" e "Dia 2".
function resolveDayNumber(dateKey: string, base: EventDayBase | undefined, fallback: number): number {
  if (!base?.startKey || dateKey < base.startKey) return fallback;
  const skipped = base.excludedDateKeys.filter((key) => key > base.startKey! && key < dateKey).length;
  return keyToDayCount(dateKey) - keyToDayCount(base.startKey) - skipped + 1;
}

// Agrupa as sessões (Occurrence) por dia LOCAL de início — a régua/timeline é
// por dia, então cada grupo vira uma aba "Dia N". Sessões dentro de cada dia
// saem ordenadas por horário de início.
export function groupOccurrenceGroupsByDay(
  groups: OccurrenceEvaluationGroup[],
  eventDayBase?: EventDayBase,
): SessionsDayBucket[] {
  const buckets = new Map<string, Omit<SessionsDayBucket, "dayNumber">>();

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
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .map((bucket, index) => ({
      ...bucket,
      dayNumber: resolveDayNumber(bucket.dateKey, eventDayBase, index + 1),
      groups: [...bucket.groups].sort(
        (a, b) => Date.parse(a.occurrence.startsAt) - Date.parse(b.occurrence.startsAt),
      ),
    }));
}

export default groupOccurrenceGroupsByDay;
