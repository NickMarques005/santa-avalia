import { generateDefaultRubricLevels, QuestionRubric, RubricLevel } from "@/shared/types/features/form/form-scoring.types";

// GERAÇÃO DE RUBRICAS

/**
 * Gera template de rubrica padrão para uma questão
 * @param maxPoints - Pontos máximos da questão
 * @returns Configuração de rubrica pronta para uso
 */
export function generateDefaultRubric(maxPoints: number): QuestionRubric {
  return {
    enabled: true,
    levels: generateDefaultRubricLevels(maxPoints),
    requireJustification: false,
  };
}

/**
 * Atualiza faixas de pontos de rubricas quando maxPoints muda
 * Mantém as proporções dos níveis existentes
 * @param rubric - Rubrica atual
 * @param newMaxPoints - Novos pontos máximos
 * @returns Rubrica com pontos atualizados
 */
export function updateRubricPointsProportionally(
  rubric: QuestionRubric,
  newMaxPoints: number,
): QuestionRubric {
  if (!rubric.enabled || rubric.levels.length === 0) {
    return rubric;
  }

  const oldMaxPoints = Math.max(...rubric.levels.map((l) => l.maxPoints));

  if (oldMaxPoints === 0) {
    // Se não tinha pontos, gera nova rubrica
    return generateDefaultRubric(newMaxPoints);
  }

  const ratio = newMaxPoints / oldMaxPoints;

  const updatedLevels = rubric.levels.map((level) => ({
    ...level,
    minPoints: Math.round(level.minPoints * ratio * 100) / 100,
    maxPoints: Math.round(level.maxPoints * ratio * 100) / 100,
  }));

  return {
    ...rubric,
    levels: updatedLevels,
  };
}

/**
 * Valida se níveis de rubrica não têm overlaps e cobrem toda faixa
 * @param levels - Níveis da rubrica
 * @param maxPoints - Pontos máximos esperados
 * @returns Objeto com validação e erros
 */
export function validateRubricLevels(
  levels: RubricLevel[],
  maxPoints: number,
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (levels.length === 0) {
    errors.push("Rubrica deve ter pelo menos um nível");
    return { isValid: false, errors };
  }

  // Ordena por order
  const sorted = [...levels].sort((a, b) => a.order - b.order);

  // Verifica overlaps e gaps
  for (let i = 0; i < sorted.length; i++) {
    const level = sorted[i];

    // Validações básicas
    if (level.minPoints > level.maxPoints) {
      errors.push(
        `Nível "${level.label}": minPoints (${level.minPoints}) maior que maxPoints (${level.maxPoints})`,
      );
    }

    if (level.minPoints < 0) {
      errors.push(`Nível "${level.label}": minPoints não pode ser negativo`);
    }

    // Verifica se próximo nível conecta corretamente
    if (i < sorted.length - 1) {
      const nextLevel = sorted[i + 1];
      if (level.maxPoints + 0.01 < nextLevel.minPoints) {
        errors.push(
          `Gap entre "${level.label}" e "${nextLevel.label}": ${level.maxPoints} → ${nextLevel.minPoints}`,
        );
      }
      if (level.maxPoints > nextLevel.minPoints) {
        errors.push(`Overlap entre "${level.label}" e "${nextLevel.label}"`);
      }
    }
  }

  // Verifica cobertura total
  const lowestMin = Math.min(...sorted.map((l) => l.minPoints));
  const highestMax = Math.max(...sorted.map((l) => l.maxPoints));

  if (lowestMin > 0) {
    errors.push(`Rubrica não cobre pontos de 0 a ${lowestMin}`);
  }

  if (highestMax < maxPoints) {
    errors.push(`Rubrica não cobre pontos de ${highestMax} a ${maxPoints}`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}