import React from "react";
import { CompactEvaluationView } from "@/features/evaluations/types/evaluation.types";
import styles from "../ResourceItem.module.scss";
import { FaClipboardCheck } from "react-icons/fa6";
import { NO_GRADE_LABEL, formatFinalGrade, hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";
interface ResourceEvaluationItemProps {
  evaluation: CompactEvaluationView;
  onClick?: () => void;
}
const ResourceEvaluationItem: React.FC<ResourceEvaluationItemProps> = ({
  evaluation,
  onClick
}) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "completed":
        return "#22c55e";
      case "in_progress":
        return "#f59e0b";
      case "available":
        return "#3b82f6";
      case "overdue":
        return "#ea580c";
      case "not_evaluated":
        return "#9ca3af";
      default:
        return "#6b7280";
    }
  };
  return <div className={styles.resourceItem} onClick={onClick}>
      <div className={styles.iconContainer} style={{
      backgroundColor: "#fdfdfd"
    }}>
        <FaClipboardCheck size={16} color="#999" />
      </div>
      <div className={styles.itemInfo}>
        <div className={styles.itemName}>{evaluation.title}</div>
        {hasFinalGrade(evaluation.finalGrade) && <div className={styles.grade}>{formatFinalGrade(evaluation.finalGrade)}</div>}
        {evaluation.status === "completed" && evaluation.finalGrade === null && <div className={styles.grade}>{NO_GRADE_LABEL}</div>}
        {evaluation.status && !hasFinalGrade(evaluation.finalGrade) && evaluation.finalGrade !== null && <div className={styles.statusDot} style={{
        backgroundColor: getStatusColor(evaluation.status)
      }} />}
      </div>
    </div>;
};
export default ResourceEvaluationItem;