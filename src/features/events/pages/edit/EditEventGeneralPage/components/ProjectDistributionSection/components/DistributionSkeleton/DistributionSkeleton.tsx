import React from "react";
import styles from "./DistributionSkeleton.module.scss";
import { SkeletonBox, SkeletonCircle } from "@/shared/components/feedback/skeleton";

// Esqueleto com a forma da seção: painel do donut + legenda e o card de cobertura.
const DistributionSkeleton: React.FC = () => (
  <>
    <div className={styles.chartPanel}>
      <SkeletonCircle size={150} />
      <div className={styles.legend}>
        {Array.from({ length: 5 }, (_, index) => (
          <SkeletonBox key={index} height={14} />
        ))}
      </div>
    </div>
    <SkeletonBox height={148} radius={14} />
  </>
);

export default DistributionSkeleton;
