// sections/PointsPreview.tsx
import React from "react";
import clsx from "clsx";
import styles from "./ScoringPointsPreview.module.scss";
import { ScoringPointsPreviewProps } from "./types";

const ScoringPointsPreview: React.FC<ScoringPointsPreviewProps> = ({
  maxPoints,
  sectionMaxPoints,
  sectionTitle,
  className,
}) => {
  return (
    <div className={clsx(styles.pointsPreview, className)}>
      <div className={styles.previewItem}>
        <span className={styles.previewLabel}>Pontos máximos:</span>
        <span className={styles.previewValue}>
          {maxPoints.toFixed(2)} / {sectionMaxPoints.toFixed(2)}
        </span>
      </div>
      <div className={styles.previewItem}>
        <span className={styles.previewLabel}>
          Da seção ({sectionTitle || "Sem título"}):
        </span>
        <span className={styles.previewValue}>
          {sectionMaxPoints.toFixed(2)} pts
        </span>
      </div>
    </div>
  );
};

export default ScoringPointsPreview;
