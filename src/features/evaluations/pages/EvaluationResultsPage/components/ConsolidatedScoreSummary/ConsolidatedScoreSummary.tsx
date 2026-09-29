import React from "react";
import clsx from "clsx";
import { LuSigma, LuTriangleAlert, LuUsers } from "react-icons/lu";
import styles from "./ConsolidatedScoreSummary.module.scss";
import { ConsolidatedScoreSummaryProps } from "./types";
import { formatConsolidationMethodLabel } from "@/features/evaluations/helpers/evaluationConsolidation.helpers";
import images from "@/shared/utils/ui/images/images";

const ConsolidatedScoreSummary: React.FC<ConsolidatedScoreSummaryProps> = ({ result, maxScore }) => {
  const activeOutliers = result.outliers.filter((o) => !o.discarded);
  const illustrationSrc = images.evaluation_images.illustrations.results_consolidated_illustration;
  const hasDiscarded = result.evaluationsDiscarded > 0;

  return (
    <div className={styles.summary}>
      <div className={styles.mainRow}>
        <div className={styles.illustrationCell}>
          <span className={styles.illustrationGlow} aria-hidden="true" />
          {illustrationSrc ? (
            <img src={illustrationSrc} alt="" className={styles.illustration} />
          ) : (
            <span className={styles.illustrationFallback} aria-hidden="true">
              <LuSigma size={34} />
            </span>
          )}
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.gradeBlock}>
          <span className={styles.gradeLabel}>Nota consolidada</span>
          <span className={styles.gradeValue}>
            {result.finalGrade.toFixed(1)}
            <span className={styles.gradeMax}>/ {maxScore}</span>
          </span>
          <span className={styles.gradeMethod}>
            <LuSigma size={12} />
            {formatConsolidationMethodLabel(result.method)}
          </span>
        </div>

        <span className={styles.divider} aria-hidden="true" />

        <div className={styles.statsGrid}>
          <div className={styles.statCell}>
            <span className={styles.statIcon}>
              <LuUsers size={17} />
            </span>
            <span className={styles.statText}>
              <span className={styles.statValue}>{result.evaluationsConsidered}</span>
              <span className={styles.statLabel}>Avaliações consideradas</span>
            </span>
          </div>

          <div className={styles.statCell}>
            <span className={clsx(styles.statIcon, hasDiscarded && styles.statIconWarning)}>
              <LuTriangleAlert size={17} />
            </span>
            <span className={styles.statText}>
              <span className={styles.statValue}>{result.evaluationsDiscarded}</span>
              <span className={styles.statLabel}>Descartadas</span>
            </span>
          </div>
        </div>
      </div>

      {activeOutliers.length > 0 && (
        <div className={styles.outlierNotice}>
          <LuTriangleAlert size={14} />
          <span>
            {activeOutliers.length === 1
              ? "1 avaliação destoa significativamente da média do grupo."
              : `${activeOutliers.length} avaliações destoam significativamente da média do grupo.`}
          </span>
        </div>
      )}
    </div>
  );
};

export default ConsolidatedScoreSummary;
