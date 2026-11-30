import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { EventStatus } from "@/shared/types/event/event.structure.types";
import { isEventClosedStatus } from "@/features/events/helpers/eventStatusHandler";

export type SessionStatus = "upcoming" | "ongoing" | "ended";

export const SESSION_STATUS_LABELS: Record<SessionStatus, string> = {
  upcoming: "Futura",
  ongoing: "Em andamento",
  ended: "Encerrada",
};

// Comparação "naive" (sem timezone-aware math): nenhum utilitário de data
// com timezone existe hoje em src/shared/utils/date/*, então isso é
// consistente com o resto do app, não uma regressão desta feature (ver
// progress/RDN-3K-*.md).
function getSessionTemporalStatus(session: EventSession, now: Date): SessionStatus {
  const startsAt = new Date(session.startsAt).getTime();
  const endsAt = new Date(session.endsAt).getTime();
  const current = now.getTime();

  if (current < startsAt) return "upcoming";
  if (current > endsAt) return "ended";
  return "ongoing";
}

// O horário da sessão só vale como "andamento real" quando o evento está de
// fato em andamento. Antes disso (rascunho / agendado) nada aconteceu ainda,
// então a sessão não pode estar "Em andamento" nem "Encerrada" só porque o
// relógio passou pela janela dela; depois que o evento termina (encerrado,
// concluído) ou é cancelado, nenhuma sessão pode continuar "rolando".
export function getSessionStatus(
  session: EventSession,
  now: Date,
  eventStatus: EventStatus | undefined,
): SessionStatus {
  if (isEventClosedStatus(eventStatus)) return "ended";
  if (eventStatus === "in_progress") return getSessionTemporalStatus(session, now);
  return "upcoming";
}

// Rótulo exibido no badge — o estado do evento muda o texto sem mudar o
// agrupamento usado pelo filtro/contadores (SessionStatus): "Agendada" é uma
// sessão que ainda vai acontecer, "Cancelada" é uma que não vai mais.
export function getSessionStatusLabel(
  status: SessionStatus,
  eventStatus: EventStatus | undefined,
): string {
  if (eventStatus === "cancelled") return "Cancelada";
  if (status === "upcoming" && eventStatus !== "in_progress") return "Agendada";
  return SESSION_STATUS_LABELS[status];
}
