/** Retorna a cor da barra de acordo com a faixa de nota média (escala 0–10) */
export function getScoreBarColor(average: number): string {
    if (average >= 8) return "#7f1d1d";
    if (average >= 6) return "#b91c1c";
    if (average >= 4) return "#ef4444";
    return "#fca5a5";
}