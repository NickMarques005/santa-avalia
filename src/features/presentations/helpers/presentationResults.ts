import type { PresentationProjectResult } from "@/features/presentations/types/presentation.types";

/** Nota na escala da apresentação (pt-BR, 1–2 casas); null = "—". */
export const formatResultGrade = (value: number | null) =>
  value === null ? "—" : value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });

/** Diferença com sinal (+0,75 / −0,25). */
export const formatGradeDelta = (delta: number) =>
  `${delta > 0 ? "+" : delta < 0 ? "−" : ""}${formatResultGrade(Math.abs(delta))}`;

/** Largura da barra (0–100%) pela escala da apresentação. */
export const gradeBarPercent = (grade: number | null, maxGrade: number) =>
  maxGrade > 0 ? Math.max(0, Math.min(100, ((grade ?? 0) / maxGrade) * 100)) : 0;

export const projectDisplayName = (project: Pick<PresentationProjectResult, "name">) =>
  project.name?.trim() || "Projeto sem nome";

/**
 * Situação do projeto no resultado: `ranked` = tem nota (entra no ranking); `answered` = recebeu avaliação, mas nenhuma
 * com nota (formulário só de coleta); `pending` = nenhuma avaliação enviada ainda; `no_show` = todas as avaliações foram
 * "não compareceu" (não apresentou).
 */
export type ProjectResultState = "ranked" | "answered" | "pending" | "no_show";

export const projectResultState = (
  project: Pick<PresentationProjectResult, "grade" | "submittedCount" | "noShow">,
): ProjectResultState =>
  project.grade !== null ? "ranked" : project.submittedCount > 0 ? "answered" : project.noShow ? "no_show" : "pending";

export const PROJECT_RESULT_STATE_LABEL: Record<Exclude<ProjectResultState, "ranked">, string> = {
  answered: "Só respostas",
  pending: "Sem avaliação enviada",
  no_show: "Não apresentou",
};
