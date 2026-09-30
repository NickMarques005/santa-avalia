import type { SessionFormAssignmentItem } from "@/features/events/types/edit/session/session-assignable-item.types";

// Único critério de "vínculo form×projeto sem sessão designada" (RDN de
// Sessões, modo "designada") — fonte única consumida tanto por
// SessionsAlertBanners/useSessionsPageData (aviso na página de Sessões)
// quanto pela checagem de prontidão de publicação do evento (que agora vive
// no backend — `sessions_unassigned` em eventPublishReadiness.service.ts).
export function getUnassignedFormAssignments(
  assignments: SessionFormAssignmentItem[],
): SessionFormAssignmentItem[] {
  return assignments.filter((a) => !a.currentSessionId);
}

export default getUnassignedFormAssignments;
