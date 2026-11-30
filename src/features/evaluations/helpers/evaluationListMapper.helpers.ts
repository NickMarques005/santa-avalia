import type {
  ActiveEvaluationItem,
  BaseEvaluationItem,
  EvaluationApiListItem,
} from "@/features/evaluations/types/evaluation.item.types";

const FALLBACK_DATE = new Date(0).toISOString();

// Item cru da API (`GET /evaluations/mine`, `GET /events/:id/evaluations`) → item de lista da UI. Nomes ausentes
// (projeto/avaliador/formulário apagados) viram um rótulo neutro em vez de "null" na tela.
export function toBaseEvaluationItem(item: EvaluationApiListItem): BaseEvaluationItem {
  return {
    id: item.id,
    title: item.formTitle ?? "Formulário removido",
    eventId: item.eventId ?? "",
    eventName: item.eventName ?? "",
    eventEndDate: item.eventEndAt ?? undefined,
    projectId: item.projectId,
    projectName: item.projectName ?? "Projeto removido",
    status: item.status,
    finalGrade: item.finalGrade ?? null,
    finalPercentage: item.finalPercentage ?? null,
    startedAt: item.status === "in_progress" ? (item.updatedAt ?? item.createdAt) : undefined,
    // Concluída: o "quando" da lista é o envio, não o último toque (ex.: descarte/trava mexem no updatedAt).
    updatedAt:
      (item.status === "completed" ? item.submittedAt : null) ?? item.updatedAt ?? item.createdAt ?? FALLBACK_DATE,
    evaluator: {
      id: item.evaluatorId,
      name: item.evaluatorName ?? "Avaliador",
      avatarUrl: item.evaluatorAvatarUrl ?? undefined,
    },
    discarded: item.discarded === true,
    startedLate: item.startedLate === true,
    lockedAt: item.lockedAt ?? null,
    scheduledAt: item.scheduledAt ?? null,
    answeredCount: item.answeredCount,
    questionsTotal: item.questionsTotal,
    projectImageUrl: item.projectImageUrl,
    formId: item.formId,
    formAssignmentId: item.formAssignmentId,
    formThemeColor: item.formThemeColor,
    formSnapshotUrl: item.formSnapshotUrl,
    hasScoring: item.hasScoring,
  };
}

// "Continue de onde parou": avaliação em andamento + o progresso (respondidas / total do formulário).
export function toActiveEvaluationItem(item: BaseEvaluationItem): ActiveEvaluationItem {
  const total = item.questionsTotal ?? 0;
  const filled = Math.min(item.answeredCount ?? 0, total || item.answeredCount || 0);
  return {
    id: item.id,
    evaluatorName: item.evaluator.name,
    evaluatorAvatar: item.evaluator.avatarUrl,
    eventId: item.eventId,
    eventName: item.eventName,
    projectId: item.projectId,
    projectName: item.projectName,
    projectImage: item.projectImageUrl ?? undefined,
    lastActivityAt: item.updatedAt ?? item.startedAt,
    progressPct: total > 0 ? Math.min(100, Math.round((filled / total) * 100)) : 0,
    criteriaFilled: filled,
    criteriaTotal: total,
  };
}
