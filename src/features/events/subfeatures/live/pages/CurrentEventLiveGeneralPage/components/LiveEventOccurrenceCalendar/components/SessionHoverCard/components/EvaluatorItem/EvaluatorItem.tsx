import React from "react";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import type { CalendarSessionEvaluator } from "../../../../types";
import styles from "./EvaluatorItem.module.scss";

interface EvaluatorItemProps {
  evaluator: CalendarSessionEvaluator;
}

const EvaluatorItem: React.FC<EvaluatorItemProps> = ({ evaluator }) => (
  <div className={styles.evaluator}>
    <ProfileAvatar
      backgroundColor="rgba(105, 116, 130)"
      avatarImage={evaluator.avatarUrl}
      size={36}
    />
    <span className={styles.name} title={evaluator.name}>
      {evaluator.name}
    </span>
    <span className={styles.count}>
      {evaluator.evaluationsDone}/{evaluator.evaluationsAssigned}
    </span>
  </div>
);

export default EvaluatorItem;
