import React from "react";
import styles from "./EvaluationPageHeader.module.scss";
import { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import { EVALUATION_RESOURCE_STATUS } from "@/features/evaluations/constants/evaluationResourceStatus.config";
import { EVALUATION_STATUS_ICON } from "@/features/evaluations/constants/evaluationStatusIcon.config";
import { resourceStatusToneColors } from "@/shared/constants/component/resource-status-tone.config";

interface EvaluationStatusIconBadgeProps {
  status: EvaluationStatus;
}

// Badge circular sobreposto ao canto da ilustração — substitui o
// ResourceStatusBadge que antes ficava solto no header (agora só disponível
// dentro do EvaluationStatusPopover).
const EvaluationStatusIconBadge: React.FC<EvaluationStatusIconBadgeProps> = ({
  status,
}) => {
  const { tone, label } = EVALUATION_RESOURCE_STATUS[status];
  const Icon = EVALUATION_STATUS_ICON[status];
  const colors = resourceStatusToneColors[tone];

  return (
    <span
      className={styles.statusIconBadge}
      style={{ background: colors.dot }}
      role="img"
      aria-label={`Status: ${label}`}
      title={label}
    >
      <Icon className={styles.statusIconBadgeIcon} />
    </span>
  );
};

export default EvaluationStatusIconBadge;
