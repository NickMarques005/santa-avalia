
import { FormContent } from "@/features/form/types/form-content.types";
import { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import { FormSection } from "@/features/form/types/form.types";
import { getAnswerValidationError, isEmptyAnswer } from "./question-answer-validation";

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

  // Obrigatória é mais estrita que "tem valor": checkboxes sem opção e grid sem linha respondida não contam.
  if (isEmptyAnswer(responses[content.id])) {
    const label = content.question || "Questão sem título";
    return `"${label}" é obrigatória`;
  }

  return null;
}

/**
 * Verifica se a resposta preenchida respeita a configuração da questão (limites, formato, opções, grids).
 * Resposta vazia não é validada aqui — obrigatoriedade é `getResponseError`. O servidor aplica a mesma regra no submit.
 */
export function getAnswerError(content: QuestionContent, responses: FormResponses): string | null {
  const message = getAnswerValidationError(content, responses[content.id]);
  if (!message) return null;

  const label = content.question || "Questão sem título";
  return `"${label}": ${message}`;
}

/**
 * Verifica se uma questão com scoring manual tem avaliação pendente.
 * Retorna a mensagem de erro ou null se estiver ok.
 *
 * Só bloqueia questão RESPONDIDA (mesma regra do servidor): a resposta existe mas falta o nível da rubrica/a nota
 * manual — a nota sairia subestimada. Questão opcional NÃO respondida conta 0, como as automáticas, e não bloqueia
 * (a obrigatoriedade é checada à parte em `getResponseError`). Sem `responses`, mantém o comportamento antigo.
 */
export function getScoringError(
  content: QuestionContent,
  scoringData: FormScoringData,
  responses?: FormResponses
): string | null {
  const weight = content.weight;
  if (!weight?.enabled || weight.scoringType !== "manual") return null;

  if (responses) {
    if (isEmptyAnswer(responses[content.id])) return null;
  }

  const label = content.question || "Questão sem título";
  const data = scoringData[content.id];
  const rubric = "rubric" in content ? content.rubric : undefined;

  if (rubric?.enabled) {
    if (!data?.rubric?.selectedLevelId) {
      return `"${label}" aguarda seleção de nível na rubrica`;
    }
    if (rubric.requireJustification && !data.rubric.justification?.trim()) {
      return `"${label}" exige justificativa na rubrica`;
    }
  } else {
    if (data?.manualScore === undefined || data?.manualScore === null) {
      return `"${label}" aguarda pontuação manual`;
    }
  }

  return null;
}

/**
 * Andamento do preenchimento: quantas questões OBRIGATÓRIAS já têm resposta (mesma regra de `getResponseError`).
 * Sem nenhuma obrigatória, conta todas as questões — `onlyRequired` diz qual dos dois foi usado.
 */
export function countQuestionProgress(
  sections: FormSection[],
  responses: FormResponses
): { answered: number; total: number; onlyRequired: boolean } {
  const questions = sections.flatMap((section) =>
    section.content.filter((content): content is QuestionContent => content.type === "question")
  );
  const required = questions.filter((question) => question.isRequired);
  const counted = required.length > 0 ? required : questions;

  return {
    answered: counted.filter((question) => !isEmptyAnswer(responses[question.id])).length,
    total: counted.length,
    onlyRequired: required.length > 0,
  };
}

export interface ResponseFormIssue {
  questionId: string;
  message: string;
}

/**
 * Coleta os erros de resposta e scoring de uma lista de conteúdos, já com o id da questão de cada um.
 */
export function collectResponseFormIssues(
  contents: FormContent[],
  responses: FormResponses,
  scoringData: FormScoringData
): ResponseFormIssue[] {
  const issues: ResponseFormIssue[] = [];

  for (const content of contents) {
    if (content.type !== "question") continue;

    // Uma mensagem por questão: "obrigatória" e "resposta inválida" nunca coexistem (inválida pressupõe preenchida).
    const responseError = getResponseError(content, responses) ?? getAnswerError(content, responses);
    if (responseError) issues.push({ questionId: content.id, message: responseError });

    const scoringError = getScoringError(content, scoringData, responses);
    if (scoringError) issues.push({ questionId: content.id, message: scoringError });
  }

  return issues;
}

/**
 * Coleta todos os erros de resposta e scoring de uma lista de conteúdos.
 */
export function collectResponseFormErrors(
  contents: FormContent[],
  responses: FormResponses,
  scoringData: FormScoringData
): string[] {
  return collectResponseFormIssues(contents, responses, scoringData).map((issue) => issue.message);
}

/**
 * Constrói um mapa { questionId → mensagem de erro } (a primeira de cada questão).
 * Casa por `questionId`, nunca pelo título: questões novas nascem todas como "Pergunta sem título".
 */
export function buildResponseFormErrorMap(issues: ResponseFormIssue[]): Record<string, string> {
  const map: Record<string, string> = {};

  for (const { questionId, message } of issues) {
    map[questionId] ??= message;
  }

  return map;
}