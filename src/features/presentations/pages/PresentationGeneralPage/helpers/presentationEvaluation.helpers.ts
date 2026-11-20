import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import type { Presentation, PresentationEvaluationItem } from "@/features/presentations/types/presentation.types";

// Ainda dá para responder (o servidor confere a janela e a vez).
export const OPEN_STATUSES: readonly PresentationEvaluationItem["status"][] = ["scheduled", "available", "overdue", "in_progress"];

// Enviada abre o detalhe; o resto (e a revisão de uma enviada) abre a tela de avaliar.
export const evaluationPath = (item: PresentationEvaluationItem, revise = false) =>
  (item.status === "completed" && !revise ? CompleteEvaluationsPaths.EVALUATION_DETAIL : CompleteEvaluationsPaths.MAKE_EVALUATION).replace(
    ":evaluationId",
    encodeURIComponent(item.id),
  );

export const formatGrade = (grade: number | null) =>
  grade === null ? null : grade.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });

// "Um projeto por vez": só o da vez e os que já se apresentaram abrem (o servidor também barra).
export const isProjectReleased = (presentation: Presentation, projectId: string) =>
  presentation.settings?.evaluation?.mode !== "sequential" ||
  projectId === presentation.currentProjectId ||
  (presentation.presentedProjectIds ?? []).includes(projectId);
