import React from "react";
import classNames from "classnames";
import styles from "./PendingTasksCard.module.scss";
import images from "@/shared/utils/ui/images/images";

interface PendingTasksCardProps {
  count: number;
  className?: string;
}

const PendingTasksCard: React.FC<PendingTasksCardProps> = ({
  count,
  className,
}) => {
  return (
    <div className={classNames(styles.card, className)}>
      <div className={styles.content}>
        <span className={styles.label}>Pendentes</span>
        <span className={styles.value}>{count}</span>
        <span className={styles.hint}>A fazer ou em andamento</span>
      </div>
      <img
        className={styles.illustration}
        src={
          images.task_images.illustrations
            .tasks_pending_checklist_dashboard_illustration
        }
        alt=""
      />
    </div>
  );
};

export default PendingTasksCard;
