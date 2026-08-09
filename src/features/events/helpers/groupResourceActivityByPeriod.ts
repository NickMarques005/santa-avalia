import {
  ResourceActivityChartPoint,
  ResourceActivityEvent,
  ResourceActivityPeriodKey,
} from "@/features/events/types/edit/resource/resource-activity.types";

// Trunca uma data pro início do dia (UTC), usado como chave de bucket.
function startOfDayUTC(date: Date): Date {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

function startOfWeekUTC(date: Date): Date {
  const d = startOfDayUTC(date);
  const day = d.getUTCDay(); // 0 = domingo
  d.setUTCDate(d.getUTCDate() - day);
  return d;
}

function formatDayLabel(date: Date): string {
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

function formatWeekLabel(date: Date): string {
  return `sem. ${formatDayLabel(date)}`;
}

interface GroupOptions {
  now?: Date;
  // Necessário só quando period === "all" — define o início real do range
  // (ex: data de criação do evento, ou do primeiro recurso cadastrado).
  eventStartAt?: string;
}

/**
 * Agrupa eventos de atividade em pontos de gráfico por dia (ou semana, se o
 * range for muito longo). Espelha o groupSubmissionsByPeriod — a diferença
 * é que aqui cada ponto carrega a lista de eventos originais (não só a
 * contagem), porque o hover precisa listar o que aconteceu naquele bucket.
 */
export function groupResourceActivityByPeriod(
  records: ResourceActivityEvent[],
  period: ResourceActivityPeriodKey,
  options: GroupOptions = {},
): ResourceActivityChartPoint[] {
  const now = options.now ?? new Date();

  let rangeStart: Date;
  let useWeekBuckets = false;

  if (period === "last7days") {
    rangeStart = startOfDayUTC(now);
    rangeStart.setUTCDate(rangeStart.getUTCDate() - 6);
  } else if (period === "last30days") {
    rangeStart = startOfDayUTC(now);
    rangeStart.setUTCDate(rangeStart.getUTCDate() - 29);
  } else {
    const eventStart = options.eventStartAt
      ? new Date(options.eventStartAt)
      : now;
    rangeStart = startOfDayUTC(eventStart);
    const spanDays = Math.max(
      1,
      Math.round((now.getTime() - rangeStart.getTime()) / 86_400_000),
    );
    useWeekBuckets = spanDays > 60; // range muito longo — evita um gráfico com 200+ pontos
  }

  // Monta os buckets vazios primeiro, na ordem certa — assim o gráfico
  // mostra "zero atividade" nos dias sem nada, em vez de pular o dia.
  const buckets = new Map<string, ResourceActivityChartPoint>();
  const cursor = useWeekBuckets
    ? startOfWeekUTC(rangeStart)
    : startOfDayUTC(rangeStart);
  const step = useWeekBuckets ? 7 : 1;

  while (cursor.getTime() <= now.getTime()) {
    const key = cursor.toISOString();
    buckets.set(key, {
      label: useWeekBuckets ? formatWeekLabel(cursor) : formatDayLabel(cursor),
      bucketStart: key,
      count: 0,
      events: [],
    });
    cursor.setUTCDate(cursor.getUTCDate() + step);
  }

  for (const record of records) {
    const occurredAt = new Date(record.occurredAt);
    if (occurredAt.getTime() < rangeStart.getTime()) continue;

    const bucketKey = (
      useWeekBuckets ? startOfWeekUTC(occurredAt) : startOfDayUTC(occurredAt)
    ).toISOString();
    const bucket = buckets.get(bucketKey);
    if (!bucket) continue; // fora do range visível (ex: bucket parcial na ponta)

    bucket.events.push(record);
    bucket.count += 1;
  }

  return Array.from(buckets.values());
}
