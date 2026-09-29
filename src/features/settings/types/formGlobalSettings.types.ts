import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { ScoringMode } from "@/features/form/types/form-scoring.types";
import { SubmissionMode } from "@/features/form/types/form-settings.types";

/** Preferências globais do usuário para o Form Builder — auto-provisionadas com defaults no backend na primeira leitura. */
export interface FormGlobalSettings {
  autoVersioningEnabled: boolean;
  defaultQuestionsRequired: boolean;
  /** Pede confirmação antes de excluir uma pergunta no builder. */
  confirmBeforeDeleteQuestion: boolean;
  /** Cor de tema aplicada por padrão a formulários novos. `null` = sem
   * preferência global — o builder aplica o próprio default (azul). */
  defaultThemeColor: FormThemeColor | null;
  /** Seed de `settings.experience.showQuestionNumbers` em formulários novos. */
  defaultShowQuestionNumbers: boolean;
  /** Seed de `settings.experience.oneQuestionPerPage` em formulários novos. */
  defaultOneQuestionPerPage: boolean;
  /** Seed de `settings.evaluation.scoringMode` em formulários novos. */
  defaultScoringMode: ScoringMode;
  /** Seed de `settings.evaluation.maxScore` em formulários novos. */
  defaultMaxScore: number;
  /** Seed de `settings.submission.mode` em formulários novos. */
  defaultSubmissionMode: SubmissionMode;
  /** Seed de `settings.submission.confirmationMessage` em formulários novos. */
  defaultConfirmationMessage: string;
  /** Seed de `settings.notifications.notifyOnSubmission` em formulários novos. */
  defaultNotifyOnSubmission: boolean;
}

export type UpdateFormGlobalSettingsValues = Partial<FormGlobalSettings>;
