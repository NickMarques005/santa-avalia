import React from "react";
import clsx from "clsx";
import styles from "./StatProfileItem.module.scss";
import { StatProfileItemProps } from "./types";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";

const StatProfileItem: React.FC<StatProfileItemProps> = ({
  icon: Icon,
  label,
  value = 0,
  hint,
  progress,
  className,
}) => {
  return (
    <article className={clsx(styles.card, className)} role="group" aria-label={`${label}: ${value}`}>
      <span className={styles.iconTile} aria-hidden>
        <Icon size={22} color="currentColor" />
      </span>

      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>

      {(progress !== undefined || hint) && (
        <div className={styles.footer}>
          {progress !== undefined && <GenericProgressBar progress={progress} height={6} color="#dc2626" />}
          {hint && <span className={styles.hint}>{hint}</span>}
        </div>
      )}
    </article>
  );
};

export default StatProfileItem;
