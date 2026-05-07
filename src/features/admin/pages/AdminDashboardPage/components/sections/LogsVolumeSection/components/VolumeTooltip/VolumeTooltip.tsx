import React from "react";
import type { TooltipProps } from "recharts";
import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
import { LogLevel } from "@/shared/types/features/logs/log.types";
import styles from "./VolumeTooltip.module.scss";
import { LEVEL_COLORS } from "@/features/admin/pages/AdminDashboardPage/hooks/useLogsVolumeBehavior";

const LEVELS: { key: LogLevel; name: string }[] = [
  { key: "error", name: "Error" },
  { key: "warn", name: "Warn" },
  { key: "info", name: "Info" },
  { key: "debug", name: "Debug" },
];

const VolumeTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({
  active,
  payload,
  label,
}) => {
  if (!active || !payload?.length) return null;

  return (
    <div className={styles.tooltip}>
      <span className={styles.tooltipLabel}>{label}</span>
      {LEVELS.map(({ key, name }) => {
        const found = payload.find((p) => p.dataKey === key);
        if (!found) return null;
        return (
          <div key={key} className={styles.tooltipRow}>
            <span
              className={styles.tooltipDot}
              style={{ background: LEVEL_COLORS[key] }}
            />
            <span className={styles.tooltipName}>{name}</span>
            <span className={styles.tooltipValue}>{found.value}</span>
          </div>
        );
      })}
    </div>
  );
};

export default VolumeTooltip;