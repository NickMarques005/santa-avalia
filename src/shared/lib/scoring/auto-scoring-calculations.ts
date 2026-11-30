import type { FormQuestionType } from "@/shared/types/form/form-question-config.types";
import { OTHER_OPTION_ID } from "@/shared/lib/validation/question-answer-validation";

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

/** Escala linear: pontos proporcionais à posição do valor entre `scaleMin` e `scaleMax` (ex.: 7 em 0–10). */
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

/** Rating: pontos proporcionais às estrelas/corações marcados sobre `scaleMax`. */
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

/** Múltipla escolha: o peso da opção marcada (0 se não tiver peso). */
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

/** Checkboxes: combina os pesos das opções marcadas conforme `strategy` ("sum" | "capped" | "percentage"). */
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
 * Grade de múltipla escolha: soma o peso das células marcadas.
 * `responses` é `{ rowIndex: "rowIndex-colIndex" }`; `gridWeights` usa a chave "rótuloLinha-rótuloColuna".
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
 * Grade de caixas: soma o peso das células marcadas, limitado a `maxPoints`.
 * `responses` é `{ rowIndex: ["rowIndex-colIndex", ...] }`; `gridWeights` usa a chave "rótuloLinha-rótuloColuna".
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

/** Função de cálculo automático para o tipo da questão, ou `null` se o tipo não pontua sozinho. */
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

/** Se o tipo da questão aceita pontuação automática. */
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
