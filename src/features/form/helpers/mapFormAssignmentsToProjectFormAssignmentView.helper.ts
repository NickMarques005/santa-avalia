import type { FormAssignment } from "@/shared/types/form/form-assignment.types";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { ProjectFormAssignmentView } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

// Cruza os FormAssignment de um projeto (só carregam formId) com a
// listagem de forms do evento (useListEventForms) pra resolver
// título/status/snapshot de exibição — FormAssignment não tem esses
// campos embutidos. Assignments cujo form não é encontrado na lista
// (raro — form deletado, ou lista de forms ainda não carregada) são
// filtrados, não quebram a UI com título vazio.
export function mapFormAssignmentsToProjectFormAssignmentView(
  assignments: FormAssignment[],
  formsById: Map<string, EditFormItem>,
): ProjectFormAssignmentView[] {
  return assignments.reduce<ProjectFormAssignmentView[]>((acc, assignment) => {
    const form = formsById.get(assignment.formId);
    if (!form) return acc;

    acc.push({
      assignmentId: assignment.id,
      formId: assignment.formId,
      formTitle: form.title,
      formStatus: form.status,
      formSnapshotUrl: form.formSnapshotUrl,
      accessMode: assignment.accessMode,
      relativeWeight: assignment.relativeWeight,
      gradedEvaluatorsCount: assignment.gradedEvaluators.length,
      gradedEvaluators: assignment.gradedEvaluators.map((evaluator) => ({
        userId: evaluator.userId,
        name: evaluator.name,
        avatarUrl: evaluator.avatarUrl,
      })),
    });
    return acc;
  }, []);
}

export default mapFormAssignmentsToProjectFormAssignmentView;
