import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

// Único critério de "vínculo form×projeto sem sessão designada" (RDN de
// Sessões, modo "designada") — fonte única consumida tanto por
// SessionsAlertBanners/useSessionsPageData (aviso na página de Sessões)
// quanto pela checagem de prontidão de publicação do evento (que agora vive
// no backend — `sessions_unassigned` em eventPublishReadiness.service.ts).
export function getUnassignedFormAssignments(
  assignments: SessionFormAssignmentItem[],
): SessionFormAssignmentItem[] {
  // Vínculo sem restrição ao período da sessão avalia durante o período do evento: a sessão é só informativa.
  return assignments.filter((a) => !a.currentSessionId && a.restrictedToSessionPeriod !== false);
}

export default getUnassignedFormAssignments;
