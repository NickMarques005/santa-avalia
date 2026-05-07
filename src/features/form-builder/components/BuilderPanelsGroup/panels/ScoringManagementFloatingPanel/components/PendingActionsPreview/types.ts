import { PendingAction } from "@/features/form-builder/hooks/scoring/useScoringManagementState";

export interface PendingActionsPreviewProps {
  actions: PendingAction[];
  onRemove?: (action: PendingAction) => void;
  className?: string;
}