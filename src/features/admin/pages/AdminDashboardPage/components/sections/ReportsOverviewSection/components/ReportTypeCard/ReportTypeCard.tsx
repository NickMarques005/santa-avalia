import React from "react";
import { ReportTypeCount } from "@/shared/types/features/report/report-overview.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./ReportTypeCard.module.scss";
import { TYPE_CONFIG } from "@/features/admin/pages/AdminDashboardPage/constants/reportType.config";
import MiniPieChart from "@/shared/components/display/chart/MiniPieChart";

interface ReportTypeCardProps {
  item: ReportTypeCount;
}

const ReportTypeCard: React.FC<ReportTypeCardProps> = ({ item }) => {
  const cfg = TYPE_CONFIG[item.type];
  const Icon = cfg.icon;
  const exportedPct = item.count > 0
    ? Math.round((item.exportedCount / item.count) * 100)
    : 0;

  return (
    <div
      className={styles.card}
      style={
        {
          "--accent": cfg.accent,
          "--accent-glow": cfg.accentGlow,
          "--accent-rgb": cfg.accentRgb,
          "--track": cfg.trackColor,
        } as React.CSSProperties
      }
    >
      <div className={styles.cardSheen} aria-hidden />

      <div className={styles.top}>
        <div
          className={styles.iconWrap}
          style={{
            background: `rgba(${cfg.accentRgb}, 0.08)`,
            borderColor: `rgba(${cfg.accentRgb}, 0.18)`,
          }}
        >
          <Icon size={18} style={{ color: cfg.accent }} />
        </div>
        <MiniPieChart
          pct={exportedPct}
          accent={cfg.accent}
          trackColor={cfg.trackColor}
        />
      </div>

      <div className={styles.body}>
        <span className={styles.count} style={{ color: cfg.accent }}>
          {item.count}
        </span>
        <div className={styles.labels}>
          <span className={styles.label}>{cfg.label}</span>
          <span className={styles.sublabel}>{cfg.sublabel}</span>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.exportRow}>
          <span
            className={styles.exportCount}
            style={{ color: cfg.accent }}
          >
            {item.exportedCount}
          </span>
          <span className={styles.exportLabel}>
            de {item.count} exportados
          </span>
        </div>
        {item.lastGeneratedAt && (
          <span className={styles.lastGen}>
            {formatRelativeTimeFromNow(item.lastGeneratedAt)}
          </span>
        )}
      </div>
    </div>
  );
};

export default ReportTypeCard;