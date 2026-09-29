export interface EvaluationFooterBarProps {
  evaluatorName: string;
  evaluatorAvatarUrl?: string | null;
  evaluatorRoleLabel: string;
  onSave: () => void;
  onFinalize: () => void;
  isSaving?: boolean;
  isSubmitting?: boolean;
  disabled?: boolean;
}
