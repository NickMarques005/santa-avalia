// shared/lib/scoring/normalization.ts
/**
 * SISTEMA DE NORMALIZAÇÃO AUTOMÁTICA DE PESOS
 * ============================================
 * Garante que a soma dos pesos SEMPRE dá 100%
 * Quando um peso muda, os outros se ajustam proporcionalmente
 */

import { WeightItem } from "@/shared/types/features/form/form-scoring.types";

/**
 * Normaliza pesos para somar 100%
 * Distribui o excesso/falta proporcionalmente entre os outros items
 *
 * @param items - Items com pesos (seções ou questões)
 * @param changedId - ID do item que foi alterado (não será ajustado)
 * @param newPercentage - Novo percentual do item alterado
 * @returns Items com pesos normalizados
 */
export function normalizeWeightsAfterChange<T extends WeightItem>(
  items: T[],
  changedId: string,
  newPercentage: number,
): T[] {
  const enabledItems = items.filter((item) => item.enabled);

  if (enabledItems.length === 0) return items;
  if (enabledItems.length === 1) {
    // Só tem 1 item ativo, força 100%
    return items.map((item) =>
      item.id === changedId ? { ...item, percentage: 100 } : item,
    );
  }

  // Clamp new percentage entre 0-100
  const clampedNew = Math.max(0, Math.min(100, newPercentage));

  // Outros items (que serão ajustados)
  const otherItems = enabledItems.filter((item) => item.id !== changedId);

  // Percentual restante para distribuir entre os outros
  const remainingPercentage = 100 - clampedNew;

  if (remainingPercentage <= 0) {
    // Se o novo item tomou 100% ou mais, zera os outros
    return items.map((item) => {
      if (!item.enabled) return item;
      if (item.id === changedId) {
        return { ...item, percentage: 100 };
      }
      return { ...item, percentage: 0 };
    });
  }

  // Soma dos percentuais dos outros items (antes da mudança)
  const otherItemsTotal = otherItems.reduce(
    (sum, item) => sum + item.percentage,
    0,
  );

  // Se os outros items tinham 0%, distribui igualmente
  if (otherItemsTotal === 0) {
    const equalShare = remainingPercentage / otherItems.length;
    return items.map((item) => {
      if (!item.enabled) return item;
      if (item.id === changedId) {
        return { ...item, percentage: clampedNew };
      }
      return { ...item, percentage: equalShare };
    });
  }

  // Distribui proporcionalmente baseado nos valores anteriores
  return items.map((item) => {
    if (!item.enabled) return item;

    if (item.id === changedId) {
      return { ...item, percentage: clampedNew };
    }

    // Calcula proporção deste item em relação aos outros
    const proportion = item.percentage / otherItemsTotal;

    // Aplica a proporção no percentual restante
    const newValue = proportion * remainingPercentage;

    return {
      ...item,
      percentage: Math.round(newValue * 100) / 100, // 2 decimais
    };
  });
}

/**
 * Valida se soma dos pesos está correta (100%)
 * Tolerance de 0.01 para erros de arredondamento
 *
 * @param items - Items com pesos
 * @returns true se soma está OK
 */
export function validateWeightsSum<T extends WeightItem>(
  items: T[],
  tolerance: number = 0.01,
): boolean {
  const enabledItems = items.filter((item) => item.enabled);

  if (enabledItems.length === 0) return true;

  const sum = enabledItems.reduce((total, item) => total + item.percentage, 0);

  return Math.abs(sum - 100) <= tolerance;
}

/**
 * Ajusta pequenos erros de arredondamento
 * Adiciona/remove diferença do maior item
 *
 * @param items - Items com pesos
 * @returns Items com soma exata de 100%
 */
export function fixRoundingErrors<T extends WeightItem>(items: T[]): T[] {
  const enabledItems = items.filter((item) => item.enabled);

  if (enabledItems.length === 0) return items;

  const sum = enabledItems.reduce((total, item) => total + item.percentage, 0);
  const difference = 100 - sum;

  // Se diferença é muito pequena (< 0.01), ignora
  if (Math.abs(difference) < 0.01) return items;

  // Encontra o item com maior percentage
  const maxItem = enabledItems.reduce((max, item) =>
    item.percentage > max.percentage ? item : max,
  );

  // Ajusta o maior item
  return items.map((item) => {
    if (item.id !== maxItem.id) return item;
    return {
      ...item,
      percentage: Math.round((item.percentage + difference) * 100) / 100,
    };
  });
}
