import type {
  OccurrenceEvaluationGroup,
  OccurrenceProjectGroup,
} from "@/features/events/types/event.live.evaluation.types";
import type {
  LiveSessionOverview,
  LiveSessionProjectProgress,
} from "@/features/events/types/event.live.overview.types";
import { resolveLiveProjectState } from "./resolveLiveProjectState";

const FINISHED_STATUSES = new Set<string>(["completed", "no_show", "not_evaluated"]);

// Um projeto pode ter vários vínculos form×projeto na mesma sessão e cada
// vínculo pode ter vários avaliadores — cada linha avaliador × vínculo é 1
// avaliação (X/X avaliações). Só olha os vínculos designados A ESTA sessão.
export function computeProjectProgress(project: OccurrenceProjectGroup): LiveSessionProjectProgress {
  const rows = project.formAssignments.flatMap((fa) => fa.evaluators);
  const isEmpty = (fa: OccurrenceProjectGroup["formAssignments"][number]) => fa.evaluators.length === 0;
  // Vínculo aberto sem ninguém: a avaliação ainda não existe, mas está prevista (1 pendente) — salvo com as vagas
  // encerradas ou quando outro avaliador já pegou (quem só vê as próprias avaliações recebe o vínculo sem as linhas dele).
  const openAwaitingCount = project.formAssignments.filter(
    (fa) =>
      isEmpty(fa) &&
      fa.formAssignment.accessMode === "open" &&
      !fa.formAssignment.openClosedAt &&
      !fa.formAssignment.openTakenCount,
  ).length;
  const totalEvaluations = rows.length + openAwaitingCount;
  // Finalizadas = com nota ou sem nota (não compareceu / não avaliado): nada mais a fazer nelas.
  const completedEvaluations = rows.filter((row) => FINISHED_STATUSES.has(row.evaluation?.status ?? "")).length;
  const hasOngoing = rows.some((row) => row.evaluation?.status === "in_progress");

  const state = resolveLiveProjectState({ totalEvaluations, completedEvaluations, hasOngoing, openAwaiting: openAwaitingCount });

  return {
    projectId: project.projectId,
    projectName: project.projectName,
    imageUrl: project.projectImageUrl ?? null,
    description: project.projectDescription ?? null,
    groupMembers: project.groupMembers ?? [],
    formAssignmentIds: project.formAssignments.map((fa) => fa.formAssignment.id),
    totalEvaluations,
    completedEvaluations,
    unassignedFormAssignmentCount: project.formAssignments.filter((fa) => isEmpty(fa) && fa.formAssignment.accessMode !== "open").length,
    openAwaitingCount,
    state,
  };
}

export function computeLiveSessionOverview(group: OccurrenceEvaluationGroup): LiveSessionOverview {
  const projects = group.projects.map(computeProjectProgress);

  return {
    occurrence: group.occurrence,
    projects,
    totalProjects: projects.length,
    completedProjects: projects.filter((p) => p.state === "completed").length,
    totalEvaluations: projects.reduce((sum, p) => sum + p.totalEvaluations, 0),
    completedEvaluations: projects.reduce((sum, p) => sum + p.completedEvaluations, 0),
    unassignedProjectCount: projects.filter((p) => p.unassignedFormAssignmentCount > 0).length,
    unassignedFormAssignmentCount: projects.reduce((sum, p) => sum + p.unassignedFormAssignmentCount, 0),
  };
}
