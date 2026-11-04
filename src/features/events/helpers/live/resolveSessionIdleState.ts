import type { Occurrence } from "@/shared/types/features/period/period.types";

export type SessionIdleState = "next_today" | "next_later" | "finished_all" | "no_sessions";

const DAY_MS = 24 * 60 * 60 * 1000;

const isValidSession = (session: Occurrence) => session.status !== "cancelled" && session.status !== "superseded";

// Sessões que ainda não começaram, da mais próxima para a mais distante.
export function getUpcomingSessions(sessions: Occurrence[], now: Date): Occurrence[] {
  const nowMs = now.getTime();
  return sessions
    .filter((session) => isValidSession(session) && Date.parse(session.startsAt) > nowMs)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}

// Estado do card "Sessão Atual" quando nenhuma sessão está ao vivo.
export function resolveSessionIdleState(sessions: Occurrence[], now: Date): SessionIdleState {
  if (!sessions.some(isValidSession)) return "no_sessions";

  const [next] = getUpcomingSessions(sessions, now);
  if (!next) return "finished_all";

  return Date.parse(next.startsAt) - now.getTime() <= DAY_MS ? "next_today" : "next_later";
}
