import React from "react";
import { LuTrendingUp, LuTrendingDown, LuMinus } from "react-icons/lu";
import { LogLevel } from "@/shared/types/features/logs/log.types";
import styles from "./VolumeSummaryStrip.module.scss";
import {
  LEVEL_COLORS,
  VolumeTrend,
} from "@/features/admin/pages/AdminDashboardPage/hooks/useLogsVolumeBehavior";

const LEVELS = ["error", "warn", "info", "debug"] as LogLevel[];

const LEVEL_LABELS: Record<LogLevel, string> = {
  error: "Errors",
  warn: "Warns",
  info: "Info",
  debug: "Debug",
};

interface VolumeSummaryStripProps {
  total: number;
  trend: VolumeTrend;
  levelCounts: Record<LogLevel, number>;
}

const VolumeSummaryStrip: React.FC<VolumeSummaryStripProps> = ({
  total,
  trend,
  levelCounts,
}) => {
  const TrendIcon =
    trend.direction === "up"
      ? LuTrendingUp
      : trend.direction === "down"
        ? LuTrendingDown
        : LuMinus;

  const trendColorClass =
    trend.direction === "up"
      ? styles.trendUp
      : trend.direction === "down"
        ? styles.trendDown
        : styles.trendFlat;

  const trendLabel = trend.direction === "flat" ? "Estável" : `${trend.pct}%`;

  return (
    <div className={styles.strip}>
      <div className={styles.statSection}>
        {/* Total block */}
        <div className={styles.statBlock}>
          <span className={styles.statValue}>
            {total.toLocaleString("pt-BR")}
          </span>
          <span className={styles.statLabel}>eventos no total</span>
        </div>

        <div className={styles.divider} />

        {/* Trend block */}
        <div className={`${styles.statBlock} ${trendColorClass}`}>
          <span className={styles.trendValue}>
            <TrendIcon size={16} />
            {trendLabel}
          </span>
          <span className={styles.statLabel}>vs. período anterior</span>
        </div>
      </div>

      {/* Level pills */}
      <div className={styles.pillsGroup}>
        {LEVELS.map((lvl) => (
          <div
            key={lvl}
            className={styles.pill}
            style={
              {
                "--pill-color": LEVEL_COLORS[lvl],
              } as React.CSSProperties
            }
          >
            <span className={styles.pillCount}>
              {levelCounts[lvl].toLocaleString("pt-BR")}
            </span>
            <span className={styles.pillLabel}>{LEVEL_LABELS[lvl]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VolumeSummaryStrip;
