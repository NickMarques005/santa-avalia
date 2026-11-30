import { parseSessionsDragId, parseSessionsDropId } from "./sessionsDnd.helpers";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface ResolvedSessionsDrag {
  formAssignmentIds: string[];
  targetSessionId: string;
}

// Resolve um par (active.id, over.id) do onDragEnd do dnd-kit num conjunto
// de formAssignmentIds a mover + a sessão alvo — cobre os 3 casos: card
// solto da sidebar, header de projeto inteiro da sidebar (expande via os
// grupos já buscados, sem chamada extra) e card já dentro de uma sessão
// sendo movido para outra. Retorna null quando o drop não é acionável (over
// ausente, ou drop na mesma sessão de origem — no-op).
export function resolveSessionsDragEnd(
  activeId: string | number,
  overId: string | number | null | undefined,
  assignmentsByProject: Map<string, SessionFormAssignmentItem[]>,
): ResolvedSessionsDrag | null {
  if (!overId) return null;

  const drag = parseSessionsDragId(activeId);
  const drop = parseSessionsDropId(overId);
  if (!drag || !drop) return null;

  const targetSessionId = drop.sessionId;

  if (drag.kind === "sidebar-assignment") {
    return { formAssignmentIds: [drag.formAssignmentId], targetSessionId };
  }

  if (drag.kind === "sidebar-project") {
    const projectAssignments = assignmentsByProject.get(drag.projectId) ?? [];
    if (projectAssignments.length === 0) return null;
    return {
      formAssignmentIds: projectAssignments.map((a) => a.assignmentId),
      targetSessionId,
    };
  }

  // session-assignment: mover de uma sessão pra outra — no-op se soltar na
  // mesma sessão de origem.
  if (drag.sessionId === targetSessionId) return null;
  return { formAssignmentIds: [drag.formAssignmentId], targetSessionId };
}
