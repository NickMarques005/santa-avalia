import React from "react";
import { LuArrowUpRight, LuArrowDownRight, LuMinus } from "react-icons/lu";
import type { SystemMetricItem } from "@/shared/types/features/system/system-overview.types";
import styles from "../../SystemOverviewSection.module.scss";

interface TrendBadgeProps {
  item: SystemMetricItem;
}

const TrendBadge: React.FC<TrendBadgeProps> = ({ item }) => {
  if (item.trend === "stable" || item.changePct === undefined) {
    return (
      <span className={styles.trendStable}>
        <LuMinus size={14} />
      </span>
    );
  }

  const isPositive = item.trend === "up";
  const isGood = item.positiveIsGood ? isPositive : !isPositive;
  const Icon = isPositive ? LuArrowUpRight : LuArrowDownRight;

  return (
    <span className={styles.trendBadge} data-good={String(isGood)}>
      <Icon size={13} />
      {item.changePct}%
    </span>
  );
};

export default TrendBadge;
