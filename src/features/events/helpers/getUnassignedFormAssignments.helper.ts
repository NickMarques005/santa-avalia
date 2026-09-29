import type { SessionFormAssignmentItem } from "@/features/events/types/edit/session/session-assignable-item.types";

// Único critério de "vínculo form×projeto sem sessão designada" (RDN de
// Sessões, modo "designada") — fonte única consumida tanto por
// SessionsAlertBanners/useSessionsPageData (aviso na página de Sessões)
// quanto por computeEventPublishReadiness (bloqueio de publish do evento),
// pra não duplicar o filtro em dois lugares.
export function getUnassignedFormAssignments(
  assignments: SessionFormAssignmentItem[],
): SessionFormAssignmentItem[] {
  return assignments.filter((a) => !a.currentSessionId);
}

export default getUnassignedFormAssignments;
