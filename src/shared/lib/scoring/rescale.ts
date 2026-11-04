// shared/lib/scoring/rescale.ts
/**
 * RESCALE PROPORCIONAL DE DEPENDENTES DE PONTUAÇÃO
 * =================================================
 * Quando o `maxPoints` de uma questão muda (por mudança de peso da seção,
 * da própria questão, ou da nota máxima do formulário), os valores absolutos
 * configurados dentro dela — pesos de opções, pesos de células de grid,
 * faixas de rubrica — precisam se ajustar proporcionalmente para continuar
 * condizentes com a nova nota da questão.
 */

import { FormQuestion, isFormQuestion } from "@/features/form/types/form-content.types";
import { ChoiceOptionItem } from "@/features/form/types/form-question-config.types";
import { GridWeightConfig } from "@/features/form/types/form-scoring.types";
import { OTHER_OPTION_ID } from "@/shared/lib/validation/question-answer-validation";

/**
 * Opções + a opção "Outro" (quando habilitada e com peso) como mais uma opção: ela dispõe do mesmo orçamento de
 * pontos da questão, então entra em todo rescale/reconcile junto das demais. `splitOtherOption` desfaz a união.
 */
export function withOtherAsOption(question: FormQuestion): ChoiceOptionItem[] {
  const options = question.options ?? [];
  const otherWeight = question.optionsConfig?.allowOther
    ? question.optionsConfig.otherWeight
    : undefined;
  return otherWeight
    ? [...options, { id: OTHER_OPTION_ID, label: "", weight: otherWeight }]
    : options;
}

function splitOtherOption(
  question: FormQuestion,
  merged: ChoiceOptionItem[],
): FormQuestion {
  const other = merged.find((opt) => opt.id === OTHER_OPTION_ID);
  return {
    ...question,
    options: merged.filter((opt) => opt.id !== OTHER_OPTION_ID),
    ...(other?.weight && {
      optionsConfig: { ...question.optionsConfig, otherWeight: other.weight },
    }),
  };
}
import { FormSection } from "@/features/form/types/form.types";
import { updateRubricPointsProportionally } from "./rubrics";

const ROUNDING_TOLERANCE = 0.01;

/**
 * Reescala pesos de opções (multiple_choice/checkboxes/dropdown) proporcionalmente.
 * Preserva zeros (opção que vale 0 continua valendo 0). Corrige o drift de
 * arredondamento (2 casas por opção) no último item pesado, para que a soma
 * de todas as opções continue batendo exatamente com newMaxPoints — regra
 * usada em checkboxes.
 */
export function rescaleOptionWeights(
  options: ChoiceOptionItem[],
  oldMaxPoints: number,
  newMaxPoints: number,
): ChoiceOptionItem[] {
  const weightedIds = options
    .filter((opt) => opt.weight?.enabled)
    .map((opt) => opt.id);
  if (weightedIds.length === 0) return options;

  let rescaled: ChoiceOptionItem[];

  if (oldMaxPoints <= 0) {
    // Não havia base proporcional (tudo zerado) — distribui igualmente
    const rounded = Math.round((newMaxPoints / weightedIds.length) * 100) / 100;
    rescaled = options.map((opt) =>
      opt.weight?.enabled
        ? { ...opt, weight: { ...opt.weight, points: rounded } }
        : opt,
    );
  } else {
    const ratio = newMaxPoints / oldMaxPoints;
    rescaled = options.map((opt) => {
      if (!opt.weight?.enabled) return opt;
      return {
        ...opt,
        weight: {
          ...opt.weight,
          points: Math.round(opt.weight.points * ratio * 100) / 100,
        },
      };
    });
  }

  const sum = rescaled.reduce(
    (acc, opt) => acc + (opt.weight?.enabled ? opt.weight.points : 0),
    0,
  );
  const difference = Math.round((newMaxPoints - sum) * 100) / 100;
  if (Math.abs(difference) < ROUNDING_TOLERANCE) return rescaled;

  const lastWeightedId = weightedIds[weightedIds.length - 1];
  return rescaled.map((opt) =>
    opt.id === lastWeightedId && opt.weight?.enabled
      ? {
          ...opt,
          weight: {
            ...opt.weight,
            points: Math.round((opt.weight.points + difference) * 100) / 100,
          },
        }
      : opt,
  );
}

/**
 * Reescala pesos de células de grid (multiple_choice_grid/checkbox_grid)
 * proporcionalmente, corrigindo o drift de arredondamento na última célula
 * para que a soma de todas as células continue batendo com newMaxPoints
 * (regra usada em checkbox_grid; boa aproximação também para multiple_choice_grid).
 */
export function rescaleGridWeights(
  gridWeights: GridWeightConfig | undefined,
  oldMaxPoints: number,
  newMaxPoints: number,
): GridWeightConfig | undefined {
  if (!gridWeights?.enabled) return gridWeights;

  const cellKeys = Object.keys(gridWeights.weights);
  if (cellKeys.length === 0) return gridWeights;

  const weights: Record<string, number> = {};

  if (oldMaxPoints <= 0) {
    const rounded = Math.round((newMaxPoints / cellKeys.length) * 100) / 100;
    cellKeys.forEach((key) => {
      weights[key] = rounded;
    });
  } else {
    const ratio = newMaxPoints / oldMaxPoints;
    cellKeys.forEach((key) => {
      weights[key] = Math.round(gridWeights.weights[key] * ratio * 100) / 100;
    });
  }

  const sum = cellKeys.reduce((acc, key) => acc + weights[key], 0);
  const difference = Math.round((newMaxPoints - sum) * 100) / 100;
  if (Math.abs(difference) >= ROUNDING_TOLERANCE) {
    const lastKey = cellKeys[cellKeys.length - 1];
    weights[lastKey] = Math.round((weights[lastKey] + difference) * 100) / 100;
  }

  return { ...gridWeights, weights };
}

/**
 * Aplica o rescale proporcional em todos os dependentes de pontuação de uma
 * questão (opções, grid, rubrica) com base na variação de `maxPoints`.
 * Não faz nada se `oldMaxPoints === newMaxPoints`.
 */
export function rescaleQuestionScoringDependents(
  question: FormQuestion,
  oldMaxPoints: number,
  newMaxPoints: number,
): FormQuestion {
  if (oldMaxPoints === newMaxPoints) return question;

  let updated: FormQuestion = question;

  if (updated.options && updated.options.length > 0) {
    updated = splitOtherOption(
      updated,
      rescaleOptionWeights(
        withOtherAsOption(updated),
        oldMaxPoints,
        newMaxPoints,
      ),
    );
  }

  if (updated.gridWeights) {
    updated = {
      ...updated,
      gridWeights: rescaleGridWeights(
        updated.gridWeights,
        oldMaxPoints,
        newMaxPoints,
      ),
    };
  }

  if (updated.rubric?.enabled) {
    updated = {
      ...updated,
      rubric: updateRubricPointsProportionally(updated.rubric, newMaxPoints),
    };
  }

  return updated;
}

/**
 * Aplica um novo `maxPoints` a uma questão, reescalando seus dependentes
 * (opções/grid/rubrica) quando o valor efetivamente muda. Ponto único de
 * entrada para manter maxPoints e dependentes sempre consistentes.
 */
export function applyQuestionMaxPoints(
  question: FormQuestion,
  newMaxPoints: number,
): FormQuestion {
  const oldMaxPoints = question.weight?.maxPoints ?? 0;

  const withMaxPoints: FormQuestion = {
    ...question,
    weight: {
      ...question.weight!,
      maxPoints: newMaxPoints,
    },
  };

  if (oldMaxPoints === newMaxPoints) return withMaxPoints;

  return rescaleQuestionScoringDependents(
    withMaxPoints,
    oldMaxPoints,
    newMaxPoints,
  );
}

/**
 * RECONCILIAÇÃO DE DADOS JÁ SALVOS (self-heal)
 * =============================================
 * `applyQuestionMaxPoints` só reage a uma MUDANÇA de maxPoints — não corrige
 * questões cujos dependentes já estavam fora de sincronia com o maxPoints
 * atual (ex: rubrica configurada com um maxPoints antigo, antes deste
 * rescale automático existir). Estas funções comparam o que está salvo com
 * o maxPoints vigente e corrigem o drift, independente de ter havido uma
 * mudança "ao vivo" ou não.
 */
export function reconcileQuestionScoringDependents(
  question: FormQuestion,
): FormQuestion {
  if (!question.weight?.enabled) return question;
  const maxPoints = question.weight.maxPoints;

  let updated: FormQuestion = question;

  // Rubrica: o nível mais alto precisa bater com a nota da questão.
  if (updated.rubric?.enabled && updated.rubric.levels.length > 0) {
    const currentTop = Math.max(...updated.rubric.levels.map((l) => l.points));
    const needsRescale = Math.abs(currentTop - maxPoints) > ROUNDING_TOLERANCE;

    if (needsRescale) {
      updated = {
        ...updated,
        rubric: updateRubricPointsProportionally(updated.rubric, maxPoints),
      };
    }
  }

  if (updated.options && updated.options.length > 0) {
    const merged = withOtherAsOption(updated);
    const weighted = merged.filter((opt) => opt.weight?.enabled);

    if (weighted.length > 0) {
      if (updated.questionType === "checkboxes") {
        // Soma de todas as opções (inclusive "Outro") precisa bater com a nota da questão
        const currentSum = weighted.reduce(
          (sum, opt) => sum + (opt.weight?.points ?? 0),
          0,
        );
        if (Math.abs(currentSum - maxPoints) > ROUNDING_TOLERANCE) {
          updated = splitOtherOption(
            updated,
            rescaleOptionWeights(merged, currentSum, maxPoints),
          );
        }
      } else {
        // Múltipla escolha/dropdown: nenhuma opção pode valer mais que a nota
        const needsClamp = weighted.some(
          (opt) => (opt.weight?.points ?? 0) > maxPoints + ROUNDING_TOLERANCE,
        );
        if (needsClamp) {
          updated = splitOtherOption(
            updated,
            merged.map((opt) =>
              opt.weight?.enabled && opt.weight.points > maxPoints
                ? { ...opt, weight: { ...opt.weight, points: maxPoints } }
                : opt,
            ),
          );
        }
      }
    }
  }

  if (updated.gridWeights?.enabled) {
    const cellKeys = Object.keys(updated.gridWeights.weights);

    if (cellKeys.length > 0) {
      const currentTotal =
        updated.questionType === "multiple_choice_grid" && updated.grid
          ? updated.grid.rows.reduce((sum, row) => {
              const rowMax = Math.max(
                0,
                ...updated.grid!.cols.map(
                  (col) => updated.gridWeights!.weights[`${row}-${col}`] ?? 0,
                ),
              );
              return sum + rowMax;
            }, 0)
          : cellKeys.reduce(
              (sum, key) => sum + updated.gridWeights!.weights[key],
              0,
            );

      if (Math.abs(currentTotal - maxPoints) > ROUNDING_TOLERANCE) {
        updated = {
          ...updated,
          gridWeights: rescaleGridWeights(
            updated.gridWeights,
            currentTotal,
            maxPoints,
          ),
        };
      }
    }
  }

  return updated;
}

/**
 * Roda a reconciliação em todas as questões de todas as seções. Retorna a
 * mesma referência de `sections` quando nada precisou de correção, para que
 * o chamador possa evitar um write de estado desnecessário.
 */
export function reconcileSectionsScoringDependents(
  sections: FormSection[],
): { sections: FormSection[]; changed: boolean } {
  let changed = false;

  const result = sections.map((section) => {
    let sectionChanged = false;

    const updatedContent = section.content.map((item) => {
      if (!isFormQuestion(item)) return item;
      const reconciled = reconcileQuestionScoringDependents(item);
      if (reconciled !== item) sectionChanged = true;
      return reconciled;
    });

    if (!sectionChanged) return section;

    changed = true;
    return { ...section, content: updatedContent };
  });

  return changed ? { sections: result, changed } : { sections, changed };
}
