import React from "react";
import styles from "./ChecklistSkeleton.module.scss";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";

// Esqueleto com a forma do grid 2×2 de fases.
const ChecklistSkeleton: React.FC = () => (
  <div className={styles.grid}>
    {Array.from({ length: 4 }, (_, index) => (
      <div key={index} className={styles.card}>
        <div className={styles.header}>
          <SkeletonBox width={42} height={42} radius={12} />
          <SkeletonBox height={14} width="45%" />
        </div>
        <SkeletonBox height={8} radius={999} />
        <SkeletonBox height={12} width="80%" />
        <SkeletonBox height={12} width="65%" />
      </div>
    ))}
  </div>
);

export default ChecklistSkeleton;
