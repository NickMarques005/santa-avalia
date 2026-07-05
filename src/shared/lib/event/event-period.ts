import { EventPeriodSummary } from "@/shared/types/features/event/event.view.types";
import type { EventPeriod } from "@/shared/types/features/period/period.types";

type PeriodInput = EventPeriod | EventPeriodSummary | null | undefined;

const MONTHS_PT = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00"); // força local
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${MONTHS_PT[d.getMonth()]}`;
}

/**
 * Formata o período do evento como string legível.
 * Exemplos:
 *   "22 Mai – 26 Mai 2025"
 *   "22 Mai 2025" (evento de um dia)
 *   null (sem período)
 */
export function formatEventPeriodLabel(period?: PeriodInput): string | null {
  if (!period?.startDate) return null;

  const start = formatDate(period.startDate);

  if (!period.endDate || period.endDate === period.startDate) {
    const year = new Date(period.startDate + "T00:00:00").getFullYear();
    return `${start} ${year}`;
  }

  const end = formatDate(period.endDate);
  const year = new Date(period.endDate + "T00:00:00").getFullYear();

  return `${start} – ${end} ${year}`;
}

/**
 * Retorna apenas o horário de início do primeiro slot, se disponível.
 * Exemplo: "09:00"
 */
export function formatEventStartTime(period?: PeriodInput): string | null {
  if (!period) return null;

  // EventPeriodSummary tem startTime direto
  if ("startTime" in period && period.startTime) return period.startTime;

  // EventPeriod tem slots
  if ("slots" in period && period.slots?.length) {
    return period.slots[0].startTime ?? null;
  }

  return null;
}
