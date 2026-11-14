import React from "react";
import styles from "../../EvaluationListItem.module.scss";
import EvaluatorRow from "../EvaluatorRow";
import type { OccurrenceEvaluatorRow } from "@/features/events/types/event.live.evaluation.types";
import type { OnEvaluationAction } from "../../EvaluationListItem.helpers";

interface EvaluatorListProps {
  rows: OccurrenceEvaluatorRow[];
  currentUserId?: string;
  canManage: boolean;
  compact: boolean;
  dueAt?: string | null;
  disabled: boolean;
  showLockWarning: boolean;
  onAction: OnEvaluationAction;
}

const EvaluatorList: React.FC<EvaluatorListProps> = ({ rows, currentUserId, ...rowProps }) => (
  <ul className={styles.evaluatorList}>
    {rows.map((row) => (
      <EvaluatorRow
        key={row.evaluator.userId}
        row={row}
        isCurrentUser={row.evaluator.userId === currentUserId}
        {...rowProps}
      />
    ))}
  </ul>
);

export default EvaluatorList;
