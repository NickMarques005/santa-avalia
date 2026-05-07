import { IconType } from "react-icons";
import { PendingAction } from "../hooks/scoring/useScoringManagementState";
import { TbAdjustments, TbEqual } from "react-icons/tb";

export const SCORING_MANAGEMENT_PENDING_ACTION_LABELS: Record<PendingAction, {
  label: string;
  icon: IconType;
}> = {
  distributeAll: {
    label: "Distribuir tudo igualmente",
    icon: TbEqual
  },
  normalizeWeights: {
    label: "Normalizar pesos (100%)",
    icon: TbAdjustments
  }
};