import type { FormAssignment } from "@/shared/types/form/form-assignment.types";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { FormProjectAssignmentView } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

// Cruza os FormAssignment de um form (só carregam projectId) com a
// listagem de projetos do evento (useListEventProjects) pra resolver
// nome/avatar/status/membros de exibição — FormAssignment não tem esses
// campos embutidos. Espelha mapFormAssignmentsToProjectFormAssignmentView,
// na direção inversa. Assignments cujo projeto não é encontrado na lista
// (raro — projeto deletado, ou lista ainda não carregada) são filtrados,
// não quebram a UI com nome vazio.
export function mapFormAssignmentsToFormProjectAssignmentView(
  assignments: FormAssignment[],
  projectsById: Map<string, EditProjectItem>,
): FormProjectAssignmentView[] {
  return assignments.reduce<FormProjectAssignmentView[]>((acc, assignment) => {
    const project = projectsById.get(assignment.projectId);
    if (!project) return acc;

    acc.push({
      assignmentId: assignment.id,
      projectId: assignment.projectId,
      projectName: project.name,
      projectAvatarUrl: project.avatarUrl,
      projectIsScheduled: project.isScheduled,
      projectStatus: project.status,
      isPublished: project.isPublished,
      memberCount: project.groupMembers?.length,
      accessMode: assignment.accessMode,
      relativeWeight: assignment.relativeWeight,
      gradedEvaluatorsCount: assignment.gradedEvaluators.length,
    });
    return acc;
  }, []);
}

export default mapFormAssignmentsToFormProjectAssignmentView;
