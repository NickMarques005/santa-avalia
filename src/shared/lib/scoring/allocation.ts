// shared/lib/scoring/allocation.ts
// Reparte um total entre itens mantendo a soma exata e preferindo inteiros.

const CENTS = 100;
// Distância máxima a um inteiro (ou entre itens "iguais") tratada como ruído de
// arredondamento de cálculos anteriores (ex: 29,99 / 30,01 → 30 / 30).
const SNAP_TOLERANCE = 0.02;

/**
 * Reparte `total` proporcionalmente a `weights` (2 casas decimais, soma exata).
 * - pesos praticamente iguais (ou todos zero) dividem o total igualmente;
 * - partes a ≤ 0,02 de um inteiro viram esse inteiro;
 * - o resto em centavos vai para as partes não-inteiras de maior fração
 *   (a última vence empate), nunca "estragando" um valor já inteiro.
 */
export function allocateProportionally(
  total: number,
  weights: number[],
): number[] {
  const count = weights.length;
  if (count === 0) return [];

  const sum = weights.reduce((acc, w) => acc + w, 0);
  const equalShare =
    sum <= 0 || Math.max(...weights) - Math.min(...weights) <= SNAP_TOLERANCE;
  const shares = weights.map((w) => (equalShare ? total / count : (w / sum) * total));

  const isWhole = shares.map(
    (s) => Math.abs(s - Math.round(s)) <= SNAP_TOLERANCE,
  );
  const cents = shares.map((s, i) =>
    isWhole[i] ? Math.round(s) * CENTS : Math.floor(s * CENTS + 1e-6),
  );
  const fractions = shares.map((s, i) => s * CENTS - cents[i]);

  let remainder = Math.round(total * CENTS) - cents.reduce((a, c) => a + c, 0);
  if (remainder !== 0) {
    const adjustable = shares.map((_, i) => i).filter((i) => !isWhole[i]);
    const candidates =
      adjustable.length > 0 ? adjustable : shares.map((_, i) => i);
    const step = Math.sign(remainder);
    // Somar: maior fração primeiro. Subtrair: menor fração primeiro.
    const order = [...candidates].sort(
      (a, b) => step * (fractions[b] - fractions[a]) || b - a,
    );
    for (let k = 0; remainder !== 0; k++) {
      cents[order[k % order.length]] += step;
      remainder -= step;
    }
  }

  return cents.map((c) => c / CENTS);
}
