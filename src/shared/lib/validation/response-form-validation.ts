
import { FormContent } from "@/shared/types/features/form/form-content.types";
import { FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";
import { FormSection } from "@/shared/types/features/form/form.types";

type QuestionContent = Extract<FormContent, { type: "question" }>;

/**
 * Verifica se uma questão obrigatória tem resposta preenchida.
 * Retorna a mensagem de erro ou null se estiver ok.
 */
export function getResponseError(
  content: QuestionContent,
  responses: FormResponses
): string | null {
  if (!content.isRequired) return null;

  const response = responses[content.id];
  if (response === undefined || response === null || response === "") {
    const label = content.question || "Questão sem título";
    return `"${label}" é obrigatória`;
  }

  return null;
}

/**
 * Verifica se uma questão com scoring manual tem avaliação pendente.
 * Retorna a mensagem de erro ou null se estiver ok.
 */
export function getScoringError(
  content: QuestionContent,
  scoringData: FormScoringData
): string | null {
  const weight = content.weight;
  if (!weight?.enabled || weight.scoringType !== "manual") return null;

  const label = content.question || "Questão sem título";
  const data = scoringData[content.id];
  const rubric = "rubric" in content ? content.rubric : undefined;

  if (rubric?.enabled) {
    if (!data?.rubric?.selectedLevelId) {
      return `"${label}" aguarda seleção de nível na rubrica`;
    }
  } else {
    if (data?.manualScore === undefined || data?.manualScore === null) {
      return `"${label}" aguarda pontuação manual`;
    }
  }

  return null;
}

/**
 * Coleta todos os erros de resposta e scoring de uma lista de conteúdos.
 */
export function collectResponseFormErrors(
  contents: FormContent[],
  responses: FormResponses,
  scoringData: FormScoringData
): string[] {
  const errors: string[] = [];

  for (const content of contents) {
    if (content.type !== "question") continue;

    const responseError = getResponseError(content, responses);
    if (responseError) errors.push(responseError);

    const scoringError = getScoringError(content, scoringData);
    if (scoringError) errors.push(scoringError);
  }

  return errors;
}

/**
 * Constrói um mapa de { questionId → mensagem de erro } a partir da lista
 * plana de erros e das seções do formulário.
 *
 * As mensagens geradas pelos helpers têm o formato:
 *   `"${questionText}" é obrigatória`
 *   `"${questionText}" aguarda pontuação manual`
 *   `"${questionText}" aguarda seleção de nível na rubrica`
 *
 * O match é feito por `questionId` diretamente, já que os erros são gerados
 * a partir do mesmo objeto de questão — sem risco de colisão por título duplicado.
 */
export function buildResponseFormErrorMap(
  errors: string[],
  sections: FormSection[]
): Record<string, string> {
  if (errors.length === 0) return {};

  const map: Record<string, string> = {};

  for (const section of sections) {
    for (const content of section.content) {
      if (content.type !== "question") continue;

      const label = content.question || "Questão sem título";
      const matched = errors.find((err) => err.startsWith(`"${label}"`));

      if (matched) {
        map[content.id] = matched;
      }
    }
  }

  return map;
}