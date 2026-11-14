import type { FormQuestionType } from "@/features/form/types/form-question-config.types";
import type { QuestionWeight } from "@/features/form/types/form-scoring.types";
import {
  OTHER_OPTION_ID,
  toOptionId,
} from "@/shared/lib/validation/question-answer-validation";

type ScorableOption = {
  id: string;
  weight?: { enabled: boolean; points: number; isCorrect?: boolean };
};

/**
 * Opções pontuáveis da questão: as reais + a virtual "Outro" (id reservado) quando habilitada e com peso. A resposta
 * "Outro" deve ser convertida com `toOptionId` antes de casar com estas opções.
 */
export function withOtherOption(
  options: ScorableOption[],
  optionsConfig?: { allowOther?: boolean; otherWeight?: ScorableOption["weight"] },
): ScorableOption[] {
  if (!optionsConfig?.allowOther || !optionsConfig.otherWeight) return options;
  return [...options, { id: OTHER_OPTION_ID, weight: optionsConfig.otherWeight }];
}

/**
 * Calcula pontuação automática para questões do tipo Linear Scale
 *
 * @param response - Valor selecionado pelo aluno (ex: 7 em escala 0-10)
 * @param scaleMin - Valor mínimo da escala
 * @param scaleMax - Valor máximo da escala
 * @param maxPoints - Pontos máximos da questão
 * @returns Pontuação calculada proporcionalmente
 */
export function calculateLinearScalePoints(
  response: number,
  scaleMin: number,
  scaleMax: number,
  maxPoints: number,
): number {
  // Normaliza resposta para range 0-1
  const normalizedValue = (response - scaleMin) / (scaleMax - scaleMin);

  // Multiplica pelos pontos máximos
  const points = normalizedValue * maxPoints;

  // Arredonda para 2 casas decimais
  return Math.round(points * 100) / 100;
}

/**
 * Calcula pontuação automática para questões do tipo Rating
 *
 * @param response - Número de estrelas/corações selecionados (ex: 4)
 * @param scaleMax - Máximo de estrelas/corações (ex: 5)
 * @param maxPoints - Pontos máximos da questão
 * @returns Pontuação calculada proporcionalmente
 */
export function calculateRatingPoints(
  response: number,
  scaleMax: number,
  maxPoints: number,
): number {
  // Rating sempre começa em 0 (sem seleção) ou 1 (mínimo)
  // Normaliza para porcentagem
  const percentage = response / scaleMax;

  // Multiplica pelos pontos máximos
  const points = percentage * maxPoints;

  // Arredonda para 2 casas decimais
  return Math.round(points * 100) / 100;
}

/**
 * Calcula pontuação automática para Multiple Choice
 *
 * @param selectedOptionId - ID da opção selecionada
 * @param options - Array de opções com seus pesos
 * @returns Pontos da opção selecionada (0 se não configurado)
 */
export function calculateMultipleChoicePoints(
  selectedOptionId: string,
  options: Array<{ id: string; weight?: { enabled: boolean; points: number } }>,
): number {
  const selectedOption = options.find((opt) => opt.id === selectedOptionId);

  if (!selectedOption?.weight?.enabled) {
    return 0;
  }

  return selectedOption.weight.points;
}

/**
 * Calcula pontuação automática para Checkboxes (múltipla seleção)
 *
 * @param selectedOptionIds - Array de IDs das opções selecionadas
 * @param options - Array de opções com seus pesos
 * @param maxPoints - Pontos máximos da questão (limite superior)
 * @param strategy - Estratégia de cálculo: "sum" | "capped" | "percentage"
 * @returns Pontuação calculada
 */
export function calculateCheckboxesPoints(
  selectedOptionIds: string[],
  options: Array<{
    id: string;
    weight?: { enabled: boolean; points: number; isCorrect?: boolean };
  }>,
  maxPoints: number,
  strategy: "sum" | "capped" | "percentage" = "capped",
): number {
  const selectedOptions = options.filter(
    (opt) => selectedOptionIds.includes(opt.id) && opt.weight?.enabled,
  );

  switch (strategy) {
    case "sum": {
      // Soma simples (pode ultrapassar max)
      return selectedOptions.reduce(
        (total, opt) => total + (opt.weight?.points || 0),
        0,
      );
    }

    case "capped": {
      // Soma com limite no maxPoints ⭐ RECOMENDADO
      const sum = selectedOptions.reduce(
        (total, opt) => total + (opt.weight?.points || 0),
        0,
      );
      return Math.min(sum, maxPoints);
    }

    case "percentage": {
      // Porcentagem de acertos
      const correctOptions = options.filter((opt) => opt.weight?.isCorrect);
      const correctSelected = selectedOptions.filter(
        (opt) => opt.weight?.isCorrect,
      );

      if (correctOptions.length === 0) return 0;

      const percentage = correctSelected.length / correctOptions.length;
      return Math.round(percentage * maxPoints * 100) / 100;
    }

    default:
      return 0;
  }
}

/**
 * Calcula pontuação automática para Dropdown
 * Comportamento idêntico a Multiple Choice
 */
export const calculateDropdownPoints = calculateMultipleChoicePoints;

type GridLabels = { rows: string[]; cols: string[] };

/**
 * A resposta guarda índices ({ rowIndex: "rowIndex-colIndex" }) e o builder grava os pesos por rótulo
 * ("Linha-Coluna"): traduz a célula respondida para a chave do peso.
 */
const gridWeightKey = (grid: GridLabels, rowIndex: string, cellId: string) =>
  `${grid.rows[Number(rowIndex)]}-${grid.cols[Number(cellId.slice(cellId.lastIndexOf("-") + 1))]}`;

/**
 * Calcula pontuação automática para Grid (Multiple Choice Grid)
 *
 * @param responses - Mapa de respostas: { rowIndex: "rowIndex-colIndex" }
 * @param gridWeights - Mapa de pesos: { "rótuloLinha-rótuloColuna": points }
 * @param grid - Rótulos de linhas/colunas da questão
 * @returns Soma dos pontos de todas as células selecionadas
 */
export function calculateGridPoints(
  responses: Record<string, string>,
  gridWeights: Record<string, number>,
  grid: GridLabels,
): number {
  let total = 0;

  Object.entries(responses).forEach(([rowIndex, cellId]) => {
    total += gridWeights[gridWeightKey(grid, rowIndex, cellId)] || 0;
  });

  return total;
}

/**
 * Calcula pontuação automática para Checkbox Grid
 *
 * @param responses - Mapa de respostas: { rowIndex: ["rowIndex-colIndex", ...] }
 * @param gridWeights - Mapa de pesos: { "rótuloLinha-rótuloColuna": points }
 * @param grid - Rótulos de linhas/colunas da questão
 * @param maxPoints - Pontos máximos da questão
 * @returns Soma dos pontos (limitado a maxPoints)
 */
export function calculateCheckboxGridPoints(
  responses: Record<string, string[]>,
  gridWeights: Record<string, number>,
  grid: GridLabels,
  maxPoints: number,
): number {
  let total = 0;

  Object.entries(responses).forEach(([rowIndex, cellIds]) => {
    cellIds.forEach((cellId) => {
      total += gridWeights[gridWeightKey(grid, rowIndex, cellId)] || 0;
    });
  });

  return Math.min(total, maxPoints);
}

/**
 * Factory function: retorna a função de cálculo apropriada para cada tipo
 *
 * @param questionType - Tipo da questão
 * @returns Função de cálculo ou null se não aplicável
 */
export function getAutoScoringCalculator(questionType: FormQuestionType) {
  const calculators = {
    linear_scale: calculateLinearScalePoints,
    rating: calculateRatingPoints,
    multiple_choice: calculateMultipleChoicePoints,
    checkboxes: calculateCheckboxesPoints,
    dropdown: calculateDropdownPoints,
    multiple_choice_grid: calculateGridPoints,
    checkbox_grid: calculateCheckboxGridPoints,
  };

  return calculators[questionType as keyof typeof calculators] || null;
}

/**
 * Valida se uma questão pode ter pontuação automática
 *
 * @param questionType - Tipo da questão
 * @returns true se pode ter auto-scoring
 */
export function canQuestionHaveAutoScoring(
  questionType: FormQuestionType,
): boolean {
  const autoScoringTypes: FormQuestionType[] = [
    "linear_scale",
    "rating",
    "multiple_choice",
    "checkboxes",
    "dropdown",
    "multiple_choice_grid",
    "checkbox_grid",
  ];

  return autoScoringTypes.includes(questionType);
}

/**
 * Calcula pontuação de uma resposta de questão
 * Wrapper universal que detecta o tipo e aplica o cálculo correto
 *
 * @param questionType - Tipo da questão
 * @param response - Resposta do aluno (varia por tipo)
 * @param questionConfig - Configuração da questão (scale, options, grid, etc)
 * @param weight - Configuração de peso da questão
 * @returns Pontuação calculada ou null se não aplicável
 */
export function calculateQuestionResponsePoints(
  questionType: FormQuestionType,
  response: any,
  questionConfig: any,
  weight: QuestionWeight,
): number | null {
  if (!weight.enabled || weight.scoringType !== "auto") {
    return null;
  }

  switch (questionType) {
    case "linear_scale":
      return calculateLinearScalePoints(
        response,
        questionConfig.scale.min,
        questionConfig.scale.max,
        weight.maxPoints,
      );

    case "rating":
      return calculateRatingPoints(
        response,
        questionConfig.scale.max,
        weight.maxPoints,
      );

    case "multiple_choice":
    case "dropdown":
      return calculateMultipleChoicePoints(
        toOptionId(response),
        withOtherOption(questionConfig.options, questionConfig.optionsConfig),
      );

    case "checkboxes":
      return calculateCheckboxesPoints(
        (response as string[]).map(toOptionId),
        withOtherOption(questionConfig.options, questionConfig.optionsConfig),
        weight.maxPoints,
        "capped", // estratégia padrão
      );

    case "multiple_choice_grid":
      return calculateGridPoints(
        response,
        questionConfig.gridWeights?.weights || {},
        questionConfig.grid,
      );

    case "checkbox_grid":
      return calculateCheckboxGridPoints(
        response,
        questionConfig.gridWeights?.weights || {},
        questionConfig.grid,
        weight.maxPoints,
      );

    default:
      return null;
  }
}
