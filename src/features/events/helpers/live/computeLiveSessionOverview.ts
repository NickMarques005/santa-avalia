import type {
  OccurrenceEvaluationGroup,
  OccurrenceProjectGroup,
} from "@/features/events/types/event.live.evaluation.types";
import type {
  LiveSessionOverview,
  LiveSessionProjectProgress,
} from "@/features/events/types/event.live.overview.types";
import { resolveLiveProjectState } from "./resolveLiveProjectState";

// Um projeto pode ter vários vínculos form×projeto na mesma sessão e cada
// vínculo pode ter vários avaliadores — cada linha avaliador × vínculo é 1
// avaliação (X/X avaliações). Só olha os vínculos designados A ESTA sessão.
function computeProjectProgress(project: OccurrenceProjectGroup): LiveSessionProjectProgress {
  const rows = project.formAssignments.flatMap((fa) => fa.evaluators);
  const totalEvaluations = rows.length;
  const completedEvaluations = rows.filter((row) => row.evaluation?.status === "completed").length;
  const hasOngoing = rows.some((row) => row.evaluation?.status === "in_progress");

  const state = resolveLiveProjectState({ totalEvaluations, completedEvaluations, hasOngoing });

  return {
    projectId: project.projectId,
    projectName: project.projectName,
    imageUrl: project.projectImageUrl ?? null,
    description: project.projectDescription ?? null,
    groupMembers: project.groupMembers ?? [],
    formAssignmentIds: project.formAssignments.map((fa) => fa.formAssignment.id),
    totalEvaluations,
    completedEvaluations,
    unassignedFormAssignmentCount: project.formAssignments.filter((fa) => fa.evaluators.length === 0).length,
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
