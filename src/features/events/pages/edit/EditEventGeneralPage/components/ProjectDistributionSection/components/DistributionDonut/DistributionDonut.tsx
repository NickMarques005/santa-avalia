import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import styles from "./DistributionDonut.module.scss";
import { DistributionDonutProps } from "./types";
import type { ProjectDistributionItem } from "@/features/events/types/event-project.types";

interface TooltipPayloadItem {
  payload: ProjectDistributionItem;
}

const DonutTooltip: React.FC<{
  active?: boolean;
  payload?: TooltipPayloadItem[];
}> = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className={styles.tooltip}>
      <span className={styles.tooltipLabel}>{item.label}</span>
      <span className={styles.tooltipValue}>
        {item.count} {item.count === 1 ? "projeto" : "projetos"} ({item.percentage}%)
      </span>
    </div>
  );
};

// Donut de projetos por status. O tamanho vem do container (aspect-ratio 1:1 até
// --donut-size); com um status em foco (hover na legenda/fatia) os demais esmaecem.
const DistributionDonut: React.FC<DistributionDonutProps> = ({
  items,
  total,
  activeStatus,
  onActiveChange,
}) => {
  // Status sem projeto não viram fatia (sairiam como uma fresta); seguem na legenda
  const slices = items.filter((item) => item.count > 0);

  return (
    <div className={styles.donut}>
      {total === 0 ? (
        <div className={styles.emptyRing} aria-hidden="true" />
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={slices}
              dataKey="count"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius="64%"
              outerRadius="100%"
              paddingAngle={slices.length > 1 ? 3 : 0}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              cornerRadius={3}
              onMouseEnter={(_, index) => onActiveChange(slices[index]?.status ?? null)}
              onMouseLeave={() => onActiveChange(null)}
            >
              {slices.map((item) => (
                <Cell
                  key={item.status}
                  fill={item.color}
                  fillOpacity={activeStatus && activeStatus !== item.status ? 0.28 : 1}
                  style={{ transition: "fill-opacity 0.2s ease", outline: "none" }}
                />
              ))}
            </Pie>
            <Tooltip content={<FloatingChartTooltip content={<DonutTooltip />} />} cursor={false} />
          </PieChart>
        </ResponsiveContainer>
      )}

      <div className={styles.center} aria-hidden="true">
        <span className={styles.total}>{total}</span>
        <span className={styles.totalLabel}>{total === 1 ? "projeto" : "projetos"}</span>
      </div>
    </div>
  );
};

export default DistributionDonut;
