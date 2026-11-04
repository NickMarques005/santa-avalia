import type { EvaluationAnswer } from "@/features/evaluations/types/evaluation.types";
import { answeredQuestionIds } from "@/features/evaluations/helpers/evaluationAnswers.helpers";

// Perguntas que o SERVIDOR já tem respondidas, por avaliação — o autosave/envio usa para mandar `answer: null` nas que o
// avaliador apagou (o servidor mescla por pergunta; sem isso a resposta apagada voltaria a valer). Semeado com as
// respostas do bundle na primeira consulta e atualizado a cada salvamento bem-sucedido. Vive só enquanto a página de
// responder está aberta (`forgetEvaluationAnswers` no desmonte).
const knownByEvaluation = new Map<string, Set<string>>();

export function getKnownAnsweredIds(evaluationId: string, seed?: EvaluationAnswer[]): Set<string> {
  let known = knownByEvaluation.get(evaluationId);
  if (!known) {
    known = answeredQuestionIds(seed ?? []);
    knownByEvaluation.set(evaluationId, known);
  }
  return known;
}

/** Depois de um salvamento OK: o servidor passa a ter exatamente estas respondidas (as `null` enviadas saem do conjunto). */
export function rememberSavedAnswers(evaluationId: string, sent: EvaluationAnswer[]): void {
  const known = knownByEvaluation.get(evaluationId) ?? new Set<string>();
  for (const answer of sent) {
    if (answer.answer === null || answer.answer === undefined || answer.answer === "") known.delete(answer.questionId);
    else known.add(answer.questionId);
  }
  knownByEvaluation.set(evaluationId, known);
}

export function forgetEvaluationAnswers(evaluationId: string): void {
  knownByEvaluation.delete(evaluationId);
}
