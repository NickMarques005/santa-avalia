import React from "react";
import type { TooltipProps } from "recharts";
import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
import styles from "../../SystemOverviewSection.module.scss";

const SparkTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({
  active,
  payload,
  label,
}) => {
  if (!active || !payload?.length) return null;

  return (
    <div className={styles.sparkTooltip}>
      <span className={styles.sparkTooltipLabel}>{label}</span>
      <span className={styles.sparkTooltipValue}>{payload[0].value} logs</span>
    </div>
  );
};

export default SparkTooltip;