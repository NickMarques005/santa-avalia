import React, { useMemo } from "react";
import clsx from "clsx";
import { TbClock } from "react-icons/tb";
import styles from "./PeriodSummary.module.scss";
import type { PeriodSummaryProps } from "./types";
import { buildPeriodSummary } from "../../helpers/period-summary.helpers";

const PeriodSummary: React.FC<PeriodSummaryProps> = ({
  startDate,
  endDate,
}) => {
  const summary = useMemo(
    () => buildPeriodSummary(startDate, endDate),
    [startDate, endDate],
  );

  const {
    totalDays,
    rangeLabel,
    phase,
    statusLabel,
    progress,
    currentDay,
  } = summary;

  return (
    <div className={styles.summary}>
      <div className={styles.header}>
        <div className={styles.iconBox} aria-hidden="true">
          <TbClock size={20} />
        </div>

        <div className={styles.headline}>
          <span className={styles.label}>Duração do evento</span>
          <div className={styles.valueRow}>
            <strong className={styles.days}>
              {totalDays} {totalDays === 1 ? "dia" : "dias"}
            </strong>
            <span className={styles.separator} aria-hidden="true" />
            <span className={styles.range}>{rangeLabel}</span>
          </div>
        </div>

        <span className={clsx(styles.status, styles[`status-${phase}`])}>
          <span className={styles.statusDot} aria-hidden="true" />
          {statusLabel}
        </span>
      </div>

      {phase === "ongoing" && totalDays > 1 && (
        <div className={styles.progress}>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label="Progresso do evento"
            aria-valuemin={0}
            aria-valuemax={totalDays}
            aria-valuenow={currentDay}
          >
            <div
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className={styles.progressLabel}>
            Dia {currentDay} de {totalDays}
          </span>
        </div>
      )}
    </div>
  );
};

export default PeriodSummary;
