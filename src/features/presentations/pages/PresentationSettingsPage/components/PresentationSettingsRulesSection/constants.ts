import type { CommentChoice, EvaluationMode } from "./types";

export const MODE_OPTIONS: { value: EvaluationMode; label: string }[] = [
  { value: "free", label: "Livre" },
  { value: "sequential", label: "Um projeto por vez" },
];

export const COMMENT_OPTIONS: { value: CommentChoice; label: string }[] = [
  { value: "inherit", label: "Conforme cada formulário" },
  { value: "on", label: "Permitir" },
  { value: "off", label: "Não permitir" },
];

export const TIMER_MINUTES_RANGE = { min: 1, max: 180 } as const;
export const MAX_GRADE_RANGE = { min: 1, max: 1000 } as const;
export const DEFAULT_MAX_GRADE = 10;
// Atalhos da nota máxima.
export const MAX_GRADE_PRESETS = [10, 100] as const;
export const FORM_WEIGHT_RANGE = { min: 0, max: 100 } as const;
