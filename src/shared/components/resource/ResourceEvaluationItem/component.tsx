import React from "react";
import { CompactEvaluationView } from "@/shared/types/features/evaluation/evaluation.types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "../ResourceItem.module.scss";

interface ResourceEvaluationItemProps {
  evaluation: CompactEvaluationView;
  onClick?: () => void;
}

const ResourceEvaluationItem: React.FC<ResourceEvaluationItemProps> = ({ evaluation, onClick }) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "completed": return "#22c55e";
      case "in_progress": return "#f59e0b";
      case "available": return "#3b82f6";
      case "not_evaluated": return "#9ca3af";
      default: return "#6b7280";
    }
  };

  return (
    <div className={styles.resourceItem} onClick={onClick}>
      <div className={styles.iconContainer} style={{ backgroundColor: "#fdfdfd" }}>
        <BaseIcon name="FaClipboardCheck" size={16} color="#999" />
      </div>
      <div className={styles.itemInfo}>
        <div className={styles.itemName}>{evaluation.title}</div>
        {evaluation.finalGrade !== undefined && (
          <div className={styles.grade}>{evaluation.finalGrade.toFixed(1)}</div>
        )}
        {evaluation.status && !evaluation.finalGrade && (
          <div
            className={styles.statusDot}
            style={{ backgroundColor: getStatusColor(evaluation.status) }}
          />
        )}
      </div>
    </div>
  );
};

export default ResourceEvaluationItem;