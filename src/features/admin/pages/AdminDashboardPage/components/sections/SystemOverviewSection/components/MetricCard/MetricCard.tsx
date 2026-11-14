import React from "react";
import { LuActivity } from "react-icons/lu";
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
    </div>
  );
};

export default MetricCard;