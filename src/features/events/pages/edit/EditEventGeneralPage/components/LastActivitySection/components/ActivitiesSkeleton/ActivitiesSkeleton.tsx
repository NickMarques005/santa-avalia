import React from "react";
import styles from "./ActivitiesSkeleton.module.scss";
import { SkeletonBox, SkeletonCircle } from "@/shared/components/feedback/skeleton";

// Esqueleto com a forma da lista de atividades (avatar · frase · etiqueta).
const ActivitiesSkeleton: React.FC = () => (
  <div className={styles.list}>
    {Array.from({ length: 5 }, (_, index) => (
      <div key={index} className={styles.row}>
        <SkeletonCircle size={40} />
        <div className={styles.text}>
          <SkeletonBox height={13} width="80%" />
          <SkeletonBox height={11} width="45%" />
        </div>
        <SkeletonBox height={22} width={72} radius={999} />
      </div>
    ))}
  </div>
);

export default ActivitiesSkeleton;
