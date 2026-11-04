import type {
  LiveBoardGroup,
  LiveEvaluationsPage,
  OccurrenceEvaluatorRow,
  OccurrenceFormAssignmentGroup,
  OccurrenceProjectGroup,
} from "@/features/events/types/event.live.evaluation.types";

// Cada página traz só a fatia de linhas (avaliações) dela, mas a sessão, o projeto e o vínculo podem se repetir em
// páginas seguidas. Aqui as páginas viram uma hierarquia só: nó que já existe recebe as linhas novas (em vez de
// duplicar o cabeçalho) e leva os dados da página MAIS RECENTE (summary/aggregateStatus são do conjunto inteiro).

const mergeRows = (current: OccurrenceEvaluatorRow[], incoming: OccurrenceEvaluatorRow[]): OccurrenceEvaluatorRow[] => {
  const seen = new Set(current.map((row) => row.evaluator.userId));
  const fresh = incoming.filter((row) => !seen.has(row.evaluator.userId));
  return fresh.length === 0 ? current : [...current, ...fresh];
};

const mergeAssignments = (
  current: OccurrenceFormAssignmentGroup[],
  incoming: OccurrenceFormAssignmentGroup[],
): OccurrenceFormAssignmentGroup[] => {
  const merged = new Map(current.map((fa) => [fa.formAssignment.id, fa]));
  for (const fa of incoming) {
    const existing = merged.get(fa.formAssignment.id);
    merged.set(fa.formAssignment.id, existing ? { ...fa, evaluators: mergeRows(existing.evaluators, fa.evaluators) } : fa);
  }
  return [...merged.values()];
};

const mergeProjects = (current: OccurrenceProjectGroup[], incoming: OccurrenceProjectGroup[]): OccurrenceProjectGroup[] => {
  const merged = new Map(current.map((project) => [project.projectId, project]));
  for (const project of incoming) {
    const existing = merged.get(project.projectId);
    merged.set(
      project.projectId,
      existing
        ? { ...project, formAssignments: mergeAssignments(existing.formAssignments, project.formAssignments) }
        : project,
    );
  }
  return [...merged.values()];
};

export function mergeLiveEvaluationPages(pages: LiveEvaluationsPage[]): LiveBoardGroup[] {
  const merged = new Map<string, LiveBoardGroup>();
  for (const page of pages) {
    for (const group of page.groups) {
      const existing = merged.get(group.occurrence.id);
      merged.set(
        group.occurrence.id,
        existing ? { ...group, projects: mergeProjects(existing.projects, group.projects) as LiveBoardGroup["projects"] } : group,
      );
    }
  }
  // A ordem de inserção é a do servidor (determinística) — sessões e projetos nunca trocam de lugar entre páginas.
  return [...merged.values()];
}
