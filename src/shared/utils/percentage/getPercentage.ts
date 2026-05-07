/**
 * Calcula o percentual de pontos obtidos em relação ao máximo.
 * Retorna 0 se maxPoints for 0 ou negativo (evita divisão por zero).
 * O resultado é clampado entre 0 e 100.
 */
export const getPercentage = (earnedPoints: number, maxPoints: number): number => {
  if (maxPoints <= 0) return 0;
  return Math.min(100, Math.max(0, (earnedPoints / maxPoints) * 100));
};

// Retorna o percentual formatado como string (ex: "75.5%").
export const getPercentageLabel = (earnedPoints: number, maxPoints: number, decimals = 1): string => {
  return `${getPercentage(earnedPoints, maxPoints).toFixed(decimals)}%`;
};
