import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

// Ainda dá para responder; fora disso (enviada, não compareceu, não avaliada) o cronômetro está ENCERRADO.
const OPEN_STATUSES: readonly string[] = ["scheduled", "available", "overdue", "in_progress"];

/** Minutos do "Tempo por avaliação" do evento, só com ele em andamento; null = sem cronômetro agora. */
export const eventStopwatchMinutes = (bundle: EvaluationDetailBundle): number | null =>
  bundle.event?.status === "in_progress" ? (bundle.event.evaluationTimerMinutes ?? null) : null;

export const isStopwatchFinished = (status: string) => !OPEN_STATUSES.includes(status);

/** Por que o avaliador não pode iniciar agora (o servidor também barra); null = pode. */
export const eventStopwatchBlockedReason = (bundle: EvaluationDetailBundle): string | null =>
  bundle.evaluation.lockedAt
    ? "A avaliação está bloqueada — o cronômetro volta quando ela for liberada."
    : bundle.evaluation.status === "scheduled"
      ? "A sessão desta avaliação ainda não começou."
      : null;
