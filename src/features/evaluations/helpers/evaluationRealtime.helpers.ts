import type { Evaluation } from "@/features/evaluations/types/evaluation.types";

// Payload de `evaluation:updated` (room pessoal do avaliador): a avaliação completa SEM o que é só da gestão
// (`discardReason`/`discardedById`). Chega a cada autosave, envio, bloqueio, reabertura e descarte.
export type EvaluationRealtimePayload = Pick<Evaluation, "id" | "status"> &
  Partial<Pick<Evaluation, "lockedAt" | "discarded" | "finalGrade" | "finalPercentage" | "gradeSource" | "updatedAt" | "timer">>;

// Mudou algo que decide "pode editar? mostra nota?" — status, bloqueio manual, descarte ou nota. O eco do PRÓPRIO
// autosave (mesmo status/bloqueio) NÃO conta: refazer o bundle a cada digitação seria desperdício e reiniciaria a tela.
export function hasEvaluationStateChanged(
  current: Pick<Evaluation, "status" | "lockedAt" | "discarded" | "finalGrade" | "finalPercentage">,
  incoming: EvaluationRealtimePayload,
): boolean {
  if (current.status !== incoming.status) return true;
  if (Boolean(current.lockedAt) !== Boolean(incoming.lockedAt)) return true;
  if (Boolean(current.discarded) !== Boolean(incoming.discarded)) return true;
  if ((current.finalGrade ?? null) !== (incoming.finalGrade ?? null)) return true;
  if ((current.finalPercentage ?? null) !== (incoming.finalPercentage ?? null)) return true;
  return false;
}
