import React from "react";
import clsx from "clsx";
import styles from "./GenericProgressBar.module.scss";
import { GenericProgressBarProps } from "./types";

const GenericProgressBar: React.FC<GenericProgressBarProps> = ({
  progress,
  height = 8,
  showLabel = false,
  label,
  animated = false,
  color = "#1a73e8",
  fillClassName,
  className,
  trackClassName,
}) => {
  // Garante que o progresso esteja entre 0 e 100
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  // Label padrão (se showLabel=true mas sem label customizado)
  const displayLabel = label || `${Math.round(clampedProgress)}%`;

  return (
    <div
      className={clsx(styles.progressBarWrapper, className)}
      style={{ "--progress-color": color } as React.CSSProperties}
    >
      {showLabel && (
        <div className={styles.labelWrapper}>
          <span className={styles.label}>{displayLabel}</span>
        </div>
      )}

      <div
        className={clsx(styles.progressTrack, trackClassName)}
        style={{ height: `${height}px` }}
        role="progressbar"
        aria-valuenow={clampedProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={clsx(
            styles.progressFill,
            fillClassName,
            animated && styles.animated,
          )}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
};

export default GenericProgressBar;