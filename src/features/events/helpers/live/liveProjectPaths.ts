import { CompleteCurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";

// A aba Avaliações não recebe filtro via useEventNavigation (só troca :id): o filtro vai direto como query param.
export function buildLiveEvaluationsPathForProject(eventId: string, projectId: string): string {
  const path = CompleteCurrentEventLivePaths.EVALUATIONS.replace(":id", encodeURIComponent(eventId));
  return `${path}?projectId=${encodeURIComponent(projectId)}`;
}

export function buildLiveSessionsPathWithFocus(eventId: string, sessionId: string): string {
  const path = CompleteCurrentEventLivePaths.SESSIONS.replace(":id", encodeURIComponent(eventId));
  return `${path}?sessionId=${encodeURIComponent(sessionId)}`;
}
