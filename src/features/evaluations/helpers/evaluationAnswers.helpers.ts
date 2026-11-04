import { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import { FormSection } from "@/features/form/types/form.types";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import { EvaluationAnswer } from "@/features/evaluations/types/evaluation.types";

// Converte EvaluationAnswer[] (formato persistido, RDN-4 §2.1.1) pro par
// responses/scoringData que ResponseFormProviderGroup consome como estado
// inicial (initialResponses/initialScoringData).
export function evaluationAnswersToFormResponses(answers: EvaluationAnswer[]): FormResponses {
  const responses: FormResponses = {};
  for (const answer of answers) {
    responses[answer.questionId] = answer.answer;
  }
  return responses;
}

export function evaluationAnswersToScoringData(answers: EvaluationAnswer[]): FormScoringData {
  const scoringData: FormScoringData = {};
  for (const answer of answers) {
    if (answer.scoringData) {
      scoringData[answer.questionId] = answer.scoringData;
    }
  }
  return scoringData;
}

const isEmptyResponse = (value: unknown): boolean => value === undefined || value === null || value === "";

// Caminho inverso — usado no autosave/submit pra montar EvaluationAnswer[] a
// partir do estado vivo do form (responses/scoringData), espelhando 1:1 o
// formato que o FormResponseRenderer produz, sem camada de mapeamento
// própria (mesma decisão do RDN-4 §2.1.1).
//
// O servidor MESCLA por `questionId` (autosave incremental): uma resposta que o avaliador apagou e simplesmente não
// é enviada continuaria valendo lá. Por isso, as perguntas que o servidor já conhece (`knownAnsweredIds`) e agora
// estão vazias vão com `answer: null` — o servidor trata `null` como "sem resposta" em toda parte (obrigatórias,
// nota, progresso).
export function formResponsesToEvaluationAnswers(
  sections: FormSection[],
  responses: FormResponses,
  scoringData?: FormScoringData,
  knownAnsweredIds?: ReadonlySet<string>,
): EvaluationAnswer[] {
  const answers: EvaluationAnswer[] = [];
  for (const section of sections) {
    for (const content of section.content) {
      if (!isFormQuestion(content)) continue;
      const value = responses[content.id];
      if (isEmptyResponse(value)) {
        if (knownAnsweredIds?.has(content.id)) {
          answers.push({ questionId: content.id, sectionId: section.id, questionType: content.questionType, answer: null });
        }
        continue;
      }
      answers.push({
        questionId: content.id,
        sectionId: section.id,
        questionType: content.questionType,
        answer: value,
        scoringData: scoringData?.[content.id],
      });
    }
  }
  return answers;
}

// Ids das perguntas com resposta de verdade num conjunto de respostas (base do `knownAnsweredIds` da próxima chamada).
export function answeredQuestionIds(answers: EvaluationAnswer[]): Set<string> {
  return new Set(answers.filter((answer) => !isEmptyResponse(answer.answer)).map((answer) => answer.questionId));
}
