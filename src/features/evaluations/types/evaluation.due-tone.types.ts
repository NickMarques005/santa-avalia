export type EvaluationDueTone =
  | "overdue"
  | "today"
  | "soon"
  | "normal"
  | "none";

export interface EvaluationDueInfo {
  text: string;
  tone: EvaluationDueTone;
}
