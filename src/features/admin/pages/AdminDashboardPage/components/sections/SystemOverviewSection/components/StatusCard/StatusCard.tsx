import React from "react";
import styles from "../../SystemOverviewSection.module.scss";
import { StatusConfigEntry } from "@/features/admin/pages/AdminDashboardPage/constants/systemStatus.config";

interface StatusCardProps {
  cfg: StatusConfigEntry;
  uptimeLabel: string;
  lastUpdatedLabel: string;
}

const StatusCard: React.FC<StatusCardProps> = ({
  cfg,
  uptimeLabel,
  lastUpdatedLabel,
}) => {
  const StatusIcon = cfg.icon;

  return (
    <div
      className={styles.statusContainer}
      style={{ background: cfg.gradient }}
    >
      <div className={styles.statusNoise} aria-hidden />

      <div
        className={styles.statusIconWrap}
        style={{ "--status-dark": cfg.colorDark } as React.CSSProperties}
      >
        <div className={styles.statusIconShell}>
          <div className={styles.statusIconFace}>
            <StatusIcon size={24} />
          </div>
        </div>
      </div>

      <div className={styles.statusText}>
        <div className={styles.statusUptimeRow}>
          <span className={styles.statusUptimeValue}>{uptimeLabel}</span>
          <span className={styles.statusUptimeSuffix}>no ar</span>
        </div>
        <span className={styles.statusDesc}>
          {cfg.label} · {lastUpdatedLabel}
        </span>
      </div>
    </div>
  );
};

export default StatusCard;