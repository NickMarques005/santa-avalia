// shared/lib/scoring/normalization.ts
/**
 * SISTEMA DE NORMALIZAÇÃO AUTOMÁTICA DE PESOS
 * ============================================
 * Garante que a soma dos pesos SEMPRE dá 100%
 * Quando um peso muda, os outros se ajustam proporcionalmente
 */

import { WeightItem } from "@/features/form/types/form-scoring.types";
import { omitObject } from "@/shared/utils/object/omit";
import { allocateProportionally } from "./allocation";

/**
 * Normaliza pesos para somar 100%
 * Distribui o excesso/falta proporcionalmente entre os outros items —
 * mas nunca mexe em itens travados (`manuallySetAt` definido), que o
 * usuário fixou manualmente num valor exato (ex: 50/30/20).
 *
 * Quando não sobra espaço suficiente entre os itens destravados para
 * absorver a mudança (incluindo o caso "todos travados"), destrava o item
 * manual mais antigo (menor `manuallySetAt`) e repete até sobrar espaço —
 * mesma regra cobre os dois casos.
 *
 * @param items - Items com pesos (seções ou questões)
 * @param changedId - ID do item que foi alterado (sempre tratado como travado)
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
      item.id === changedId
        ? { ...item, percentage: 100, manuallySetAt: Date.now() }
        : item,
    );
  }

  // Clamp new percentage entre 0-100
  const clampedNew = Math.max(0, Math.min(100, newPercentage));
  const changedAt = Date.now();

  // Outros items (que serão ajustados)
  const otherItems = enabledItems.filter((item) => item.id !== changedId);

  // Percentual restante para distribuir entre os outros
  const remainingPercentage = 100 - clampedNew;

  if (remainingPercentage <= 0) {
    // Se o novo item tomou 100% ou mais, zera os outros (e destrava — não
    // há mais nada de "manual" pra preservar num item zerado)
    return items.map((item) => {
      if (!item.enabled) return item;
      if (item.id === changedId) {
        return { ...item, percentage: 100, manuallySetAt: changedAt };
      }
      return { ...omitObject(item, "manuallySetAt"), percentage: 0 } as T;
    });
  }

  // Trava mais antiga primeiro (menor manuallySetAt) — candidatas a serem
  // destravadas quando não sobra espaço suficiente entre os destravados.
  const lockedByAge = [...otherItems]
    .filter((item) => item.manuallySetAt !== undefined)
    .sort((a, b) => (a.manuallySetAt ?? 0) - (b.manuallySetAt ?? 0));

  const unlockedIds = new Set(
    otherItems
      .filter((item) => item.manuallySetAt === undefined)
      .map((item) => item.id),
  );

  let lockedTotal = otherItems
    .filter((item) => !unlockedIds.has(item.id))
    .reduce((sum, item) => sum + item.percentage, 0);

  let headroom = remainingPercentage - lockedTotal;

  // Não cabe nos destravados (headroom negativo) — destrava o mais antigo
  // até sobrar espaço, ou até não haver mais ninguém travado pra destravar.
  let evictionIndex = 0;
  while (headroom < 0 && evictionIndex < lockedByAge.length) {
    const evicted = lockedByAge[evictionIndex];
    unlockedIds.add(evicted.id);
    lockedTotal -= evicted.percentage;
    headroom = remainingPercentage - lockedTotal;
    evictionIndex += 1;
  }

  const unlockedOthers = otherItems.filter((item) => unlockedIds.has(item.id));
  // Headroom pode ainda ser negativo se até destravando todo mundo não
  // couber (ex: travados que sobraram por não terem sido destravados por
  // não existir candidato) — clamppa em 0 pra nunca gerar percentuais
  // negativos.
  const distributable = Math.max(0, headroom);

  // Inteiros sempre que possível; soma exata sem centavos soltos (29,99/30,01).
  const allocated = new Map(
    allocateProportionally(
      distributable,
      unlockedOthers.map((item) => item.percentage),
    ).map((value, index) => [unlockedOthers[index].id, value]),
  );

  return items.map((item) => {
    if (!item.enabled) return item;

    if (item.id === changedId) {
      return { ...item, percentage: clampedNew, manuallySetAt: changedAt };
    }

    if (!unlockedIds.has(item.id)) {
      // Continua travado, valor preservado
      return item;
    }

    const base = item.manuallySetAt !== undefined
      ? (omitObject(item, "manuallySetAt") as T)
      : item;

    if (unlockedOthers.length === 0) {
      return base;
    }

    return { ...base, percentage: allocated.get(item.id) ?? 0 };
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
