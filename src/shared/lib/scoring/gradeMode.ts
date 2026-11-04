import type { FormSettings } from "@/features/form/types/form-settings.types";

/**
 * Nota final da avaliação — espelho do `gradeMode.helper` do backend (a regra é do servidor; aqui só decide o que a
 * tela mostra). `finalGrade` tem 3 estados, derivados de 2 settings do formulário:
 *  - `calculated`: `scoringMode = "enabled"` — o servidor calcula pelo scoring;
 *  - `manual`: `scoringMode = "none"` + `requireManualFinalGrade` — o avaliador digita (0..maxScore) ao finalizar;
 *  - `none` (padrão): ninguém produz nota ⇒ `null` (nunca 0 por ausência).
 * `isScoringEnabled` (`scoringMode !== "none"`) NÃO muda: continua sendo "scoring ligado".
 */
export type GradeMode = "calculated" | "manual" | "none";

type GradeSettings = { evaluation?: Partial<Pick<FormSettings["evaluation"], "scoringMode" | "requireManualFinalGrade" | "maxScore">> | null } | null;

export const DEFAULT_MAX_SCORE = 10;

export const resolveGradeMode = (settings: GradeSettings | undefined): GradeMode => {
  const evaluation = settings?.evaluation;
  if (evaluation?.scoringMode === "enabled") return "calculated";
  if (evaluation?.requireManualFinalGrade === true) return "manual";
  return "none";
};

/** Escala da nota: `settings.evaluation.maxScore` (o que o builder edita) ou 10. */
export const resolveMaxScore = (settings: GradeSettings | undefined): number => {
  const max = settings?.evaluation?.maxScore;
  return typeof max === "number" && Number.isFinite(max) && max > 0 ? max : DEFAULT_MAX_SCORE;
};

export type ManualGradeParse = { ok: true; value: number } | { ok: false; error: string };

/**
 * Valida a nota digitada no modo manual: número (aceita vírgula), de 0 até `maxScore`, até 2 casas.
 * Vazio ⇒ erro de obrigatoriedade (o servidor também recusa, com `FINAL_GRADE_REQUIRED`).
 */
export const parseManualFinalGrade = (raw: string, maxScore: number): ManualGradeParse => {
  const text = raw.trim().replace(",", ".");
  if (text === "") return { ok: false, error: "Informe a nota final da avaliação." };
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return { ok: false, error: "Use um número com até 2 casas decimais (ex.: 8,5)." };
  const value = Number(text);
  if (value > maxScore) return { ok: false, error: `A nota deve estar entre 0 e ${formatScore(maxScore)}.` };
  return { ok: true, value };
};

/** 1 casa decimal só quando precisa (`8` → "8", `8.5` → "8,5", `8.25` → "8,25"), pt-BR. */
export const formatScore = (value: number): string => String(Math.round(value * 100) / 100).replace(".", ",");
