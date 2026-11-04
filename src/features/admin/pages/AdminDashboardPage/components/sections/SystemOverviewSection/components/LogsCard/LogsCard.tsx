import React from "react";
import { LuActivity } from "react-icons/lu";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";
import type { SystemMetricItem } from "@/shared/types/features/system/system-overview.types";
import type { SystemHealthStatus } from "@/shared/types/features/system/system-overview.types";
import styles from "../../SystemOverviewSection.module.scss";
import { LOG_STATUS_COLOR } from "@/features/admin/pages/AdminDashboardPage/constants/systemMetrics.config";
import TrendBadge from "../TrendBadge";
import SparkTooltip from "../SparkTooltip";

interface LogsCardProps {
  metric: SystemMetricItem;
  status: SystemHealthStatus;
  // Alertas (erros + avisos) por dia, do mais antigo ao mais novo.
  sparkData: { day: string; value: number }[];
}

const LogsCard: React.FC<LogsCardProps> = ({ metric, status, sparkData }) => {
  const lc = LOG_STATUS_COLOR[status];
  const gradId = `logsSparkGrad-${status}`;

  return (
    <div
      className={styles.logsCard}
      style={
        {
          "--log-glow-left": lc.glowLeft,
          "--log-glow-right": lc.glowRight,
        } as React.CSSProperties
      }
    >
      <div className={styles.logsGlow} aria-hidden />

      <div className={styles.logsLeft}>
        <div
          className={styles.logsIconWrap}
          style={{
            background: lc.iconBg,
            borderColor: lc.iconBorder,
            color: lc.iconColor,
          }}
        >
          <LuActivity size={18} />
        </div>
        <div className={styles.logsInfo}>
          <span className={styles.logsValue}>{metric.value}</span>
          <span className={styles.logsLabel}>{metric.label}</span>
        </div>
        <TrendBadge item={metric} />
      </div>

      <div className={styles.logsChart}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={sparkData}
            margin={{ top: 4, right: 2, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={lc.stroke} stopOpacity={0.55} />
                <stop offset="100%" stopColor={lc.stroke} stopOpacity={0.06} />
              </linearGradient>
            </defs>
            <RechartsTooltip content={<SparkTooltip />} cursor={false} />
            <Area
              type="monotone"
              dataKey="value"
              stroke={lc.stroke}
              strokeWidth={1.75}
              fill={`url(#${gradId})`}
              dot={false}
              activeDot={{
                r: 3,
                fill: "#fff",
                stroke: lc.stroke,
                strokeWidth: 1.5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LogsCard;