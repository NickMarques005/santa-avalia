import type { Presentation, PresentationProjectForm } from "@/features/presentations/types/presentation.types";

export interface FormEvaluatorEntry {
  id: string;
  name: string;
  avatar: string | null;
  isExternal: boolean;
  /** Pegou a vaga num vínculo aberto (não foi designado pela gestão). */
  claimed: boolean;
}

export interface FormEvaluatorsView {
  isFinished: boolean;
  evaluators: FormEvaluatorEntry[];
}

/**
 * Quem aparece no form do projeto.
 * Antes do fim: designados (ou quem pegou a vaga) + quem avaliou sem designação (externo/convidado); vazio = aberto.
 * Encerrada: só quem enviou; vazio = não avaliado.
 */
export const resolveFormEvaluators = (
  form: PresentationProjectForm,
  presentation: Pick<Presentation, "status" | "participants">,
): FormEvaluatorsView => {
  const isFinished = presentation.status === "finished";
  const evaluations = form.evaluations ?? [];
  const fromEvaluation = (e: (typeof evaluations)[number]): FormEvaluatorEntry => ({
    id: e.evaluatorId,
    name: e.name,
    avatar: e.avatar,
    isExternal: e.isExternal,
    claimed: false,
  });

  if (isFinished) {
    return { isFinished, evaluators: evaluations.filter((e) => e.status === "completed").map(fromEvaluation) };
  }

  const designated = (form.evaluatorIds ?? []).flatMap((id): FormEvaluatorEntry[] => {
    const participant = presentation.participants?.find((p) => p.user.id === id);
    return participant
      ? [{ id, name: participant.user.name, avatar: participant.user.avatar ?? null, isExternal: false, claimed: !!form.claimed }]
      : [];
  });
  const extra = evaluations.filter((e) => !designated.some((d) => d.id === e.evaluatorId)).map(fromEvaluation);
  return { isFinished, evaluators: [...designated, ...extra] };
};
