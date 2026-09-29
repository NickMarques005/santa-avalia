// Formata um valor de pontuação no padrão pt-BR (vírgula decimal).
// Cálculos internos continuam em ponto — isto é só para exibição.
export const formatPoints = (points: number, decimals = 2): string =>
  points.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
