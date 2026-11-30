import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import type { ProjectFormAssignmentView } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { FormAssignment } from "@/shared/types/form/form-assignment.types";

// SessionFormAssignmentItem (GET events/:eventId/form-assignments) já carrega
// tudo que ProjectFormAssignmentView e FormAssignment precisam — usado pela
// página /vinculos (EditProjectFormLinksPage) pra reaproveitar
// ProjectFormAssignmentCard/EditFormAssignmentContext sem precisar de um
// segundo fetch por projeto.
export function toProjectFormAssignmentView(
  item: SessionFormAssignmentItem,
): ProjectFormAssignmentView {
  return {
    assignmentId: item.assignmentId,
    formId: item.formId,
    formTitle: item.formTitle,
    formStatus: item.formStatus ?? "draft",
    formSnapshotUrl: item.formSnapshotUrl,
    accessMode: item.accessMode,
    relativeWeight: item.relativeWeight,
    gradedEvaluatorsCount: item.gradedEvaluators.length,
    gradedEvaluators: item.gradedEvaluators.map((evaluator) => ({
      userId: evaluator.userId,
      name: evaluator.name,
      avatarUrl: evaluator.avatarUrl,
    })),
  };
}

// eventId/createdAt não vêm da listagem event-wide, mas nenhum consumidor
// atual (useEditFormAssignmentBehavior, useFormAssignmentActions,
// ViewFormAssignmentDetailSidebar) lê esses 2 campos — só id/gradedEvaluators/
// accessMode/relativeWeight/projectId importam de verdade aqui.
export function toFormAssignment(
  item: SessionFormAssignmentItem,
  eventId: string,
): FormAssignment {
  return {
    id: item.assignmentId,
    formId: item.formId,
    projectId: item.projectId,
    eventId,
    gradedEvaluators: item.gradedEvaluators,
    accessMode: item.accessMode,
    openEvaluatorsLimit: item.openEvaluatorsLimit,
    restrictedToSessionPeriod: item.restrictedToSessionPeriod,
    relativeWeight: item.relativeWeight,
    createdAt: "",
  };
}
