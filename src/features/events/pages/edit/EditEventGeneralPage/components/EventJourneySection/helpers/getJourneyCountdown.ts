import { format, isValid, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { AcademicEvent } from "@/features/events/types/event.types";
import { resolveEventSchedule } from "../../../helpers/eventSchedule";
import { formatTimeSpan } from "../../../helpers/formatTimeSpan";
import type { JourneyCountdownInfo } from "../types";

// Datas só com dia ("2026-11-12") não têm hora pra mostrar.
const formatMoment = (iso: string): string | null => {
  const date = parseISO(iso);
  if (!isValid(date)) return null;
  return iso.includes("T")
    ? format(date, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })
    : format(date, "dd/MM/yyyy", { locale: ptBR });
};

const toMs = (iso: string | null): number | null => {
  if (!iso) return null;
  const date = parseISO(iso);
  return isValid(date) ? date.getTime() : null;
};

/**
 * Texto do "quanto falta" da jornada — depende do momento do evento:
 * rascunho/agendado → começa em…; em andamento → termina em…; encerrado/cancelado →
 * registro do que aconteceu. `null` só quando nem há o que dizer.
 */
export function getJourneyCountdown(
  event: AcademicEvent,
  now: number,
): JourneyCountdownInfo | null {
  const status = event.status ?? "draft";
  const { startAt, endAt } = resolveEventSchedule(event);
  const startMs = toMs(startAt);
  const endMs = toMs(endAt);

  if (status === "cancelled") {
    const cancelledAt = event.lifecycle?.cancelledAt;
    return {
      title: "Evento cancelado",
      subtitle: cancelledAt ? formatMoment(cancelledAt) : null,
      tone: "danger",
    };
  }

  if (status === "closed" || status === "completed") {
    return {
      title: status === "completed" ? "Evento concluído" : "Evento encerrado",
      subtitle: endAt ? formatMoment(endAt) : null,
      tone: "neutral",
    };
  }

  if (status === "in_progress") {
    if (endMs === null) return { title: "Em andamento", subtitle: null, tone: "success" };
    return endMs > now
      ? {
          title: `Termina em ${formatTimeSpan(endMs - now)}`,
          subtitle: endAt ? formatMoment(endAt) : null,
          tone: "success",
        }
      : {
          title: "Prazo de encerramento atingido",
          subtitle: endAt ? formatMoment(endAt) : null,
          tone: "warning",
        };
  }

  // draft | upcoming
  if (startMs === null) {
    return {
      title: "Defina o período do evento",
      subtitle: "Sem data de início",
      tone: "warning",
    };
  }

  return startMs > now
    ? {
        title: `Começa em ${formatTimeSpan(startMs - now)}`,
        subtitle: startAt ? formatMoment(startAt) : null,
        tone: "info",
      }
    : {
        title: status === "upcoming" ? "Iniciando em instantes" : "A data de início já passou",
        subtitle: startAt ? formatMoment(startAt) : null,
        tone: "warning",
      };
}
