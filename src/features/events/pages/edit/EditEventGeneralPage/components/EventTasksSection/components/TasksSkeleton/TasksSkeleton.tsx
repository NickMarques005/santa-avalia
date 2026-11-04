import React from "react";
import styles from "./TasksSkeleton.module.scss";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";

// Esqueleto com a forma da seção: linhas de tarefa + o banner de status.
const TasksSkeleton: React.FC = () => (
  <>
    <div className={styles.list}>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className={styles.row}>
          <SkeletonBox width={20} height={20} radius={6} />
          <div className={styles.text}>
            <SkeletonBox height={14} width="70%" />
            <SkeletonBox height={11} width="40%" />
          </div>
          <SkeletonBox height={8} radius={999} />
        </div>
      ))}
    </div>
    <SkeletonBox height={52} radius={12} />
  </>
);

export default TasksSkeleton;
