import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";

export interface PresentationSettingsRulesSectionProps {
  presentation: Presentation;
  projects: PresentationProject[];
  canManage: boolean;
  className?: string;
}

export type CommentChoice = "inherit" | "on" | "off";

export type EvaluationMode = "free" | "sequential";

// Estado editável do formulário de regras — números ficam como texto até salvar.
export interface RulesDraft {
  mode: EvaluationMode;
  timerMinutes: string;
  allowEditAfterSubmit: boolean;
  maxGrade: string;
  passingGrade: string;
  syncFormGrades: boolean;
  weightsEnabled: boolean;
  weights: Record<string, string>;
  generalComment: CommentChoice;
}

export interface RulesForm {
  id: string;
  title: string;
}
