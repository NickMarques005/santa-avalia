import type {
  SessionAssignableProjectGroup,
  SessionFormAssignmentItem,
} from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

// Agrupamento client-side por projeto — reaproveitado tanto pela derivação
// de página inteira (useSessionsPageData, sidebar) quanto pelo agrupamento
// dos itens já designados a 1 sessão (SessionColumn).
export function groupAssignmentsByProject(
  assignments: SessionFormAssignmentItem[],
): SessionAssignableProjectGroup[] {
  const groups = new Map<string, SessionAssignableProjectGroup>();
  for (const item of assignments) {
    const existing = groups.get(item.projectId);
    if (existing) {
      existing.assignments.push(item);
    } else {
      groups.set(item.projectId, {
        projectId: item.projectId,
        projectName: item.projectName,
        projectAvatarUrl: item.projectAvatarUrl,
        assignments: [item],
      });
    }
  }
  return Array.from(groups.values());
}

export default groupAssignmentsByProject;
