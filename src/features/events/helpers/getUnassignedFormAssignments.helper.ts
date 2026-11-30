import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

// Critério único de "vínculo form×projeto sem sessão designada" (modo de sessão "designada"), usado no aviso
// da página de Sessões (SessionsAlertBanners/useSessionsPageData). A prontidão de publicação aplica a mesma
// regra no backend (`sessions_unassigned` em eventPublishReadiness.service.ts).
export function getUnassignedFormAssignments(
  assignments: SessionFormAssignmentItem[],
): SessionFormAssignmentItem[] {
  // Vínculo sem restrição ao período da sessão avalia durante o período do evento: a sessão é só informativa.
  return assignments.filter((a) => !a.currentSessionId && a.restrictedToSessionPeriod !== false);
}

export default getUnassignedFormAssignments;
