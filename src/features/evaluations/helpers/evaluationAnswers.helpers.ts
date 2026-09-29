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

// Caminho inverso — usado no autosave/submit pra montar EvaluationAnswer[] a
// partir do estado vivo do form (responses/scoringData), espelhando 1:1 o
// formato que o FormResponseRenderer produz, sem camada de mapeamento
// própria (mesma decisão do RDN-4 §2.1.1).
export function formResponsesToEvaluationAnswers(
  sections: FormSection[],
  responses: FormResponses,
  scoringData?: FormScoringData,
): EvaluationAnswer[] {
  const answers: EvaluationAnswer[] = [];
  for (const section of sections) {
    for (const content of section.content) {
      if (!isFormQuestion(content)) continue;
      const value = responses[content.id];
      if (value === undefined || value === null || value === "") continue;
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
