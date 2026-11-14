// Regras da nota média do formulário — espelham o backend (normalizeFormSettings).
// A média está na escala da nota (0–maxScore): fica entre 0 e a nota máxima, exclusive dos dois lados.

export const DEFAULT_FORM_MAX_SCORE = 10;

const round2 = (value: number) => Math.round(value * 100) / 100;

/** Mensagem de erro da média, ou null quando está válida. */
export const averageScoreError = (value: number, maxScore: number): string | null =>
  Number.isFinite(value) && value > 0 && value < maxScore
    ? null
    : `A média precisa ser maior que 0 e menor que a nota máxima (${maxScore}).`;

/** Ao trocar a nota máxima, a média acompanha na mesma proporção (6 de 10 vira 60 de 100). */
export const rescaleAverageScore = (average: number, previousMax: number, nextMax: number): number =>
  previousMax > 0 ? round2((average * nextMax) / previousMax) : average;

/** Média sugerida ao ligar a opção: metade da escala. */
export const defaultAverageScore = (maxScore: number): number => round2(maxScore / 2);

/** Passo do campo: meio ponto em escalas pequenas, inteiro nas maiores. */
export const averageScoreStep = (maxScore: number): number => (maxScore <= 10 ? 0.5 : 1);
