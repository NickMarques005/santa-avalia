export interface EvaluationFooterProgress {
  answered: number;
  total: number;
  // true: `total` conta só as obrigatórias; false: o formulário não tem obrigatórias e conta todas as questões.
  onlyRequired: boolean;
}

export interface EvaluationFooterBarProps {
  evaluatorName: string;
  evaluatorAvatarUrl?: string | null;
  evaluatorRoleLabel: string;
  onFinalize: () => void;
  // Ausente = o organizador desligou a barra de progresso do formulário.
  progress?: EvaluationFooterProgress;
  isSubmitting?: boolean;
  disabled?: boolean;
}
