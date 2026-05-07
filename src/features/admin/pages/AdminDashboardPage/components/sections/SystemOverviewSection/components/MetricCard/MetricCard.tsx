import React from "react";
import { LuActivity } from "react-icons/lu";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import type { SystemMetricItem } from "@/shared/types/features/system/system-overview.types";
import styles from "../../SystemOverviewSection.module.scss";
import { METRIC_ICON } from "@/features/admin/pages/AdminDashboardPage/constants/systemMetrics.config";
import TrendBadge from "../TrendBadge";

interface MetricCardProps {
  item: SystemMetricItem;
}

const MetricCard: React.FC<MetricCardProps> = ({ item }) => {
  const Icon = METRIC_ICON[item.key] ?? LuActivity;

  const pct = item.capacity
    ? Math.round((item.capacity.used / item.capacity.total) * 100)
    : null;

  const sparkData = item.sparkPoints?.map((v) => ({ v })) ?? null;

  // cor da linha: vermelho se ruim, verde se bom, baseado na direção atual
  const isGood = item.positiveIsGood
    ? item.trend === "up"
    : item.trend === "down";
  const sparkColor = isGood ? "#16a34a" : "#dc2626";

  return (
    <div className={styles.metricCard}>
      <div className={styles.metricCardTop}>
        <div className={styles.metricCardIcon}>
          <Icon size={18} />
        </div>
        <TrendBadge item={item} />
      </div>
      <span className={styles.metricCardValue}>{item.value}</span>
      <span className={styles.metricCardLabel}>{item.label}</span>

      {pct !== null && (
        <div className={styles.metricCapacityBar}>
          <div className={styles.metricCapacityTrack}>
            <div
              className={styles.metricCapacityFill}
              style={{ width: `${pct}%` }}
              data-warn={pct >= 80}
            />
          </div>
          <span className={styles.metricCapacityLabel}>
            {pct}% de {item.capacity!.total} {item.capacity!.unit}
          </span>
        </div>
      )}

      {sparkData && (
        <div className={styles.metricSparkline}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkData} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={sparkColor}
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default MetricCard;