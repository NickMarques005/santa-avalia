import type { EventSession } from "@/features/events/types/edit/session/event-session.types";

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
export function getSessionStatus(session: EventSession, now: Date): SessionStatus {
  const startsAt = new Date(session.startsAt).getTime();
  const endsAt = new Date(session.endsAt).getTime();
  const current = now.getTime();

  if (current < startsAt) return "upcoming";
  if (current > endsAt) return "ended";
  return "ongoing";
}
