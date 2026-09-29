// Esquema de IDs compostos do drag-and-drop de Sessões (RDN — ver
// progress/RDN-3H-event-sessions.md §4). Diferente do Form Builder, não há
// reordenação dentro de um container (ProjectSessionAssignment não tem
// campo de ordem) — é só mover-entre-containers, então os ids só precisam
// carregar "o que é" e "de onde veio", sem SortableContext.

export type SessionsDragId =
  | { kind: "sidebar-assignment"; formAssignmentId: string }
  | { kind: "sidebar-project"; projectId: string }
  | { kind: "session-assignment"; sessionId: string; formAssignmentId: string };

export type SessionsDropId = { kind: "session-drop"; sessionId: string };

const SEP = "::";

export function buildSidebarAssignmentDragId(formAssignmentId: string): string {
  return ["sidebar-assignment", formAssignmentId].join(SEP);
}

export function buildSidebarProjectDragId(projectId: string): string {
  return ["sidebar-project", projectId].join(SEP);
}

export function buildSessionAssignmentDragId(
  sessionId: string,
  formAssignmentId: string,
): string {
  return ["session-assignment", sessionId, formAssignmentId].join(SEP);
}

export function buildSessionDropId(sessionId: string): string {
  return ["session-drop", sessionId].join(SEP);
}

export function parseSessionsDragId(id: string | number): SessionsDragId | null {
  const parts = String(id).split(SEP);
  const [kind, a, b] = parts;

  if (kind === "sidebar-assignment" && a) {
    return { kind, formAssignmentId: a };
  }
  if (kind === "sidebar-project" && a) {
    return { kind, projectId: a };
  }
  if (kind === "session-assignment" && a && b) {
    return { kind, sessionId: a, formAssignmentId: b };
  }
  return null;
}

export function parseSessionsDropId(id: string | number): SessionsDropId | null {
  const parts = String(id).split(SEP);
  const [kind, a] = parts;
  if (kind === "session-drop" && a) {
    return { kind, sessionId: a };
  }
  return null;
}
