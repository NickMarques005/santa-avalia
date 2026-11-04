/** Texto de "sem nota" — formulário que não gera nota, ou avaliação concluída em modo sem nota. */
export const NO_GRADE_LABEL = "Sem nota";

/**
 * Nota final para exibição: 1 casa decimal como sempre; `null`/`undefined` = avaliação SEM nota ⇒ "—" (nunca "0.0":
 * o servidor grava `null` quando o formulário não produz nota — 0 seria uma nota inventada).
 */
export function formatFinalGrade(grade: number | null | undefined): string {
  return typeof grade === "number" && Number.isFinite(grade) ? grade.toFixed(1) : "—";
}

/** `true` quando há uma nota de verdade para mostrar. */
export function hasFinalGrade(grade: number | null | undefined): grade is number {
  return typeof grade === "number" && Number.isFinite(grade);
}
