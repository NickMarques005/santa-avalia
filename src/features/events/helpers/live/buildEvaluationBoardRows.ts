import type {
  LiveBoardGroup,
  LiveBoardSection,
  OccurrenceProjectGroup,
} from "@/features/events/types/event.live.evaluation.types";

// A aba Avaliações é uma lista virtualizada de UM nível: a hierarquia (seção → sessão → projeto) é achatada em
// linhas, no estilo de `flattenGroupsToRows`. Sessão recolhida simplesmente não gera as linhas de projeto.

export type EvaluationBoardRow =
  | { kind: "section"; key: string; section: LiveBoardSection; count: number }
  | { kind: "session"; key: string; group: LiveBoardGroup; expanded: boolean }
  | { kind: "project"; key: string; group: LiveBoardGroup; project: OccurrenceProjectGroup };

export const sessionRowKey = (group: LiveBoardGroup) => `session:${group.occurrence.id}`;
export const projectRowKey = (group: LiveBoardGroup, project: OccurrenceProjectGroup) =>
  `project:${group.occurrence.id}:${project.projectId}`;
export const assignmentRowKey = (formAssignmentId: string) => `fa:${formAssignmentId}`;

export function buildEvaluationBoardRows(
  groups: LiveBoardGroup[],
  sectionCounts: Record<LiveBoardSection, number>,
  isSessionExpanded: (group: LiveBoardGroup) => boolean,
): EvaluationBoardRow[] {
  const rows: EvaluationBoardRow[] = [];
  let currentSection: LiveBoardSection | null = null;

  for (const group of groups) {
    // "Horário livre" já se identifica pelo título do próprio cabeçalho — não ganha rótulo de seção.
    if (group.section !== currentSection) {
      currentSection = group.section;
      if (group.section !== "unassigned") {
        rows.push({ kind: "section", key: `section:${group.section}`, section: group.section, count: sectionCounts[group.section] });
      }
    }

    const expanded = isSessionExpanded(group);
    rows.push({ kind: "session", key: sessionRowKey(group), group, expanded });
    if (expanded) {
      for (const project of group.projects) {
        rows.push({ kind: "project", key: projectRowKey(group, project), group, project });
      }
    }
  }
  return rows;
}
