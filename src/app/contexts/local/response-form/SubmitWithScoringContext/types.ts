import { FormScoreResult } from "@/shared/types/form/form-scoring-response.types";
import { FormSection } from "@/shared/types/form/form.types";
import type { GradeMode } from "@/shared/lib/scoring/gradeMode";

export interface SubmitWithScoringProviderProps {
  formId: string | null;
  sections: FormSection[];
  isPreview?: boolean;
  // Como a nota final nasce neste formulário e a escala dela (derivados das settings pelo ResponseFormProviderGroup).
  gradeMode?: GradeMode;
  maxScore?: number;
  // Campo opcional de comentário geral no painel de conclusão (derivado das settings) e o texto inicial (avaliação reaberta).
  generalCommentEnabled?: boolean;
  initialGeneralComment?: string;
  // Callbacks de lifecycle
  clearAutoSave?: () => void;
  markAsSaved?: () => void;
  /** Envio real substituível (avaliador externo); ausente = PATCH /evaluations/:id/submit. */
  onSubmit?: import("@/features/evaluations/hooks/useAppFormSubmission").SubmitResponseFormHandler;
  children: React.ReactNode;
}

export interface JustificationScore {
  finalScore: number;
  averageScore: number;
}

export interface SubmitWithScoringContextValue {
  // Estados
  isSubmitting: boolean;
  isSubmitSuccess: boolean;
  requiresJustification: boolean;
  scoreResult: FormScoreResult | null;
  // Nota e média da última checagem de "abaixo da média" — o que o painel de justificativa mostra (vale no modo manual).
  justificationScore: JustificationScore | null;

  // Nota final: `manual` = o avaliador digita ao finalizar (opt-in do organizador); nos demais modos não há campo.
  gradeMode: GradeMode;
  maxScore: number;
  manualFinalGrade: string;
  setManualFinalGrade: (raw: string) => void;
  manualFinalGradeError: string | null;
  // Valida a nota digitada (mostra o erro no campo); `true` quando o modo não é manual ou a nota é válida.
  validateManualFinalGrade: () => boolean;

  // Comentário geral opcional ao concluir; nunca bloqueia o envio.
  generalCommentEnabled: boolean;
  generalComment: string;
  setGeneralComment: (text: string) => void;

  // Funções separadas por etapa
  handleStartFormSubmission: () => Promise<void>;
  checkScoring: () => Promise<boolean>;
  submitWithoutJustification: () => Promise<void>;
  submitWithJustification: (justification: string) => Promise<void>;
  cancelSubmitJustification: () => void;
  resetFormSuccess: () => void;
}
