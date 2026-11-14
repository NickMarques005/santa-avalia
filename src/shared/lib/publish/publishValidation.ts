// publishValidation.ts
import { Form } from "@/features/form/types/form.types";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import { collectQuestionConfigIssues } from "@/shared/lib/validation/question-config-issues";
import { collectFormFlowIssues } from "@/shared/lib/form-flow/formFlowIssues";
import {
  ValidationResult,
  validateFormScoring,
  findManualQuestionsWithoutRubric,
  findAutoQuestionsWithoutPoints,
  calculateScoringStats,
} from "@/shared/lib/scoring/validation";

/**
 * Validação de pré-publicação — mais estrita que `validateFormScoring`
 * (aquela é usada no painel de Critérios e Pesos, onde "sem rubrica ainda"
 * ou "nenhuma seção com peso" são estados de trabalho-em-progresso válidos,
 * por isso viram warning lá). Para publicar, esses mesmos casos viram erro
 * bloqueante — um form publicado com pontuação ativa mas incompleta não é
 * um estado válido de produto.
 */
export function validateFormForPublish(form: Form): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!form.title?.trim()) {
    errors.push("O formulário precisa de um título.");
  }

  const sections = form.sections ?? [];
  if (sections.length === 0) {
    errors.push("O formulário precisa de pelo menos uma seção.");
  }

  const hasAnyQuestion = sections.some((section) =>
    section.content.some(isFormQuestion),
  );
  if (!hasAnyQuestion) {
    errors.push("O formulário precisa de pelo menos uma pergunta.");
  }

  // Regras de resposta incoerentes (min > max, regex inválida...) — o servidor também rejeita na publicação.
  errors.push(
    ...collectQuestionConfigIssues(
      sections.flatMap((section) => section.content.filter(isFormQuestion)),
    ),
  );

  // Lógica condicional que aponta para pergunta/seção inexistente ou que volta no fluxo — o servidor também rejeita.
  errors.push(...collectFormFlowIssues(sections));

  // Validação de consistência de pesos/rubricas já implementada — reaproveita
  // como está (erros dali já são bloqueantes: soma de pesos incorreta,
  // níveis de rubrica inválidos).
  const scoringValidation = validateFormScoring(form);
  errors.push(...scoringValidation.errors);

  if (form.scoring?.enabled) {
    // Regra de publicação: se pontuação está ativa, precisa de pelo menos
    // um item pontuado (não basta estar "ativa" sem nada configurado).
    const stats = calculateScoringStats(sections);
    if (stats.questionsWithWeight === 0) {
      errors.push(
        "A pontuação está ativa, mas nenhuma pergunta tem peso configurado.",
      );
    }

    // Regra de publicação: toda pergunta manual com peso precisa de rubrica
    // (no painel de Critérios isso é só um aviso — "ainda editando" é um
    // estado válido lá; publicar sem rubrica não é).
    const missingRubric = findManualQuestionsWithoutRubric(sections);
    if (missingRubric.length > 0) {
      errors.push(
        `${missingRubric.length} pergunta(s) com pontuação manual sem rubrica configurada.`,
      );
    }

    // Regra de publicação: pergunta automática de escolha/grade sem nenhum ponto nas opções/células sempre daria 0.
    const withoutPoints = findAutoQuestionsWithoutPoints(sections);
    if (withoutPoints.length > 0) {
      errors.push(
        `${withoutPoints.length} pergunta(s) com pontuação automática sem pontos nas opções/células: ${withoutPoints
          .map((q) => `"${q.questionText || "sem título"}"`)
          .join(", ")}.`,
      );
    }
  } else {
    warnings.push(...scoringValidation.warnings);
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}
