import { generateDefaultRubricLevels, QuestionRubric, RubricLevel } from "@/shared/types/form/form-scoring.types";

// GERAÇÃO DE RUBRICAS

/** Rubrica padrão para uma questão que vale `maxPoints`. */
export function generateDefaultRubric(maxPoints: number): QuestionRubric {
  return {
    enabled: true,
    levels: generateDefaultRubricLevels(maxPoints),
    requireJustification: false,
  };
}

/** Reescala os pontos de cada nível para o novo `maxPoints`, mantendo a proporção entre eles. */
export function updateRubricPointsProportionally(
  rubric: QuestionRubric,
  newMaxPoints: number,
): QuestionRubric {
  if (!rubric.enabled || rubric.levels.length === 0) {
    return rubric;
  }

  const oldMaxPoints = Math.max(...rubric.levels.map((l) => l.points));

  if (oldMaxPoints === 0) {
    // Se não tinha pontos, gera nova rubrica
    return generateDefaultRubric(newMaxPoints);
  }

  const ratio = newMaxPoints / oldMaxPoints;

  const updatedLevels = rubric.levels.map((level) => ({
    ...level,
    points: Math.round(level.points * ratio * 100) / 100,
  }));

  return {
    ...rubric,
    levels: updatedLevels,
  };
}

/** Confere se os pontos dos níveis batem com o `maxPoints` da questão. */
export function validateRubricLevels(
  rawLevels: RubricLevel[],
  maxPoints: number,
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (rawLevels.length === 0) {
    errors.push("Rubrica deve ter pelo menos um nível");
    return { isValid: false, errors };
  }

  const tolerance = 0.01;

  rawLevels.forEach((level) => {
    if (level.points < 0) {
      errors.push(
        `Nível "${level.label}": a pontuação não pode ser negativa.`,
      );
    }

    if (level.points > maxPoints + tolerance) {
      errors.push(
        `Nível "${level.label}": a pontuação (${level.points}) não pode ultrapassar a pontuação máxima da questão (${maxPoints}). Reduza o valor desse nível.`,
      );
    }
  });

  // Alerta sobre níveis com a mesma pontuação: não impede salvar, mas indica
  // que o avaliador não vai conseguir distinguir esses níveis na nota final.
  const seen = new Map<number, string[]>();
  rawLevels.forEach((level) => {
    const labels = seen.get(level.points) ?? [];
    labels.push(`"${level.label}"`);
    seen.set(level.points, labels);
  });

  seen.forEach((labels, points) => {
    if (labels.length > 1) {
      errors.push(
        `Níveis ${labels.join(", ")} valem a mesma pontuação (${points}). Atribua valores diferentes para que cada nível represente uma nota distinta.`,
      );
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
}
