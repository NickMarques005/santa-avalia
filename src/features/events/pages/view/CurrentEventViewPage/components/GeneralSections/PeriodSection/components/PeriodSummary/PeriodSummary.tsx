import React, { useMemo } from "react";
import clsx from "clsx";
import { TbClock } from "react-icons/tb";
import styles from "./PeriodSummary.module.scss";
import type { PeriodSummaryProps } from "./types";
import { buildPeriodSummary } from "../../helpers/period-summary.helpers";
import type { PeriodPhase } from "../../helpers/period-summary.helpers";
import {
  formatMinutes,
  minutesBetween,
} from "../../helpers/schedule-days.helpers";
import { LuCalendarClock, LuFlag, LuRadio } from "react-icons/lu";
import type { IconType } from "react-icons";

const PHASE_ICON: Record<PeriodPhase, IconType> = {
  upcoming: LuCalendarClock,
  ongoing: LuRadio,
  finished: LuFlag,
};

const PeriodSummary: React.FC<PeriodSummaryProps> = ({
  startDate,
  endDate,
  dayTimeBounds,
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

  // Um dia só: "1 dia" não é duração — vale o intervalo entre a primeira e a última sessão.
  const dayMinutes =
    totalDays === 1 && dayTimeBounds
      ? minutesBetween(dayTimeBounds.start, dayTimeBounds.end)
      : 0;
  const durationValue =
    dayMinutes > 0
      ? formatMinutes(dayMinutes)
      : `${totalDays} ${totalDays === 1 ? "dia" : "dias"}`;
  const durationRange =
    dayMinutes > 0
      ? `${rangeLabel} · ${dayTimeBounds!.start} às ${dayTimeBounds!.end}`
      : rangeLabel;
  const PhaseIcon = PHASE_ICON[phase];

  return (
    <div className={styles.summary}>
      <div className={styles.header}>
        <div className={styles.iconBox} aria-hidden="true">
          <TbClock size={20} />
        </div>

        <div className={styles.headline}>
          <span className={styles.label}>Duração do evento</span>
          <div className={styles.valueRow}>
            <strong className={styles.days}>{durationValue}</strong>
            <span className={styles.separator} aria-hidden="true" />
            <span className={styles.range}>{durationRange}</span>
          </div>
        </div>

        <span className={clsx(styles.status, styles[`status-${phase}`])}>
          <PhaseIcon size={12} aria-hidden="true" />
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
