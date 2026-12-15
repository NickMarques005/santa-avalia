// TEMPORÁRIO — só para a screenshot da MainPage. Apagar este arquivo e os 2 usos (useGetEvaluationDetail,
// MakeEvaluationContent) depois.
// Uso: /app/avaliacoes/avaliar/<id de uma avaliação real>?mock — a tela finge que ela está em andamento, sem salvar nada.
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";

export const isScreenshotMock = () => new URLSearchParams(window.location.search).has("mock");

const fromNow = (minutes: number) => new Date(Date.now() + minutes * 60_000).toISOString();

export function asInProgress(bundle: EvaluationDetailBundle): EvaluationDetailBundle {
  const sessionStart = fromNow(-20);
  const sessionEnd = fromNow(40);
  return {
    ...bundle,
    evaluation: {
      ...bundle.evaluation,
      status: "in_progress",
      lockedAt: null,
      lockReason: null,
      discarded: false,
      reopenedAt: null,
      submittedAt: null,
      startedLate: false,
    },
    event: bundle.event && {
      ...bundle.event,
      status: "in_progress",
      startsAt: fromNow(-120),
      endsAt: fromNow(240),
      effectiveEndAt: fromNow(240),
    },
    occurrence: bundle.occurrence && { ...bundle.occurrence, startsAt: sessionStart, endsAt: sessionEnd },
    availability: { open: true, reason: null, sessionStartsAt: sessionStart, sessionEndsAt: sessionEnd },
    edit: { allowed: true, code: null, message: null, details: null },
    revision: null,
    viewer: { ...bundle.viewer, isEvaluator: true },
  };
}
