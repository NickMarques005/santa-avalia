import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import styles from "./MiniPieChart.module.scss";

interface MiniPieChartProps {
  pct: number;
  accent: string;
  trackColor: string;
}

const MiniPieChart: React.FC<MiniPieChartProps> = ({ pct, accent, trackColor }) => {
  const data = [{ value: pct }, { value: 100 - pct }];

  return (
    <div className={styles.wrap}>
      <ResponsiveContainer width={52} height={52}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={14}
            outerRadius={22}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            strokeWidth={0}
            paddingAngle={0}
          >
            <Cell fill={accent} />
            <Cell fill={trackColor} />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <span className={styles.label} style={{ color: accent }}>
        {pct}%
      </span>
    </div>
  );
};

export default MiniPieChart;