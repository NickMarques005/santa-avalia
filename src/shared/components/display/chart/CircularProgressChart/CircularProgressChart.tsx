import React, { useMemo } from "react";
import { PieChart, Pie, Cell } from "recharts";
import styles from "./CircularProgressChart.module.scss";

export interface CircularProgressChartProps {
  value: number; // 0-100
  size?: number;
  thickness?: number; // espessura do anel, em px
  color?: string;
  trackColor?: string;
  rounded?: boolean; // pontas arredondadas no fim do arco
  animationDuration?: number; // ms
  children?: React.ReactNode; // conteúdo central
  className?: string;
}

const CircularProgressChart: React.FC<CircularProgressChartProps> = ({
  value,
  size = 120,
  thickness = 10,
  color = "#dc2626",
  trackColor = "#fee2e2",
  rounded = true,
  animationDuration = 700,
  children,
  className,
}) => {
  const clamped = Math.min(100, Math.max(0, value));
  const outerRadius = size / 2;
  const innerRadius = outerRadius - thickness;

  const data = useMemo(
    () => [
      { name: "value", value: clamped },
      { name: "rest", value: 100 - clamped },
    ],
    [clamped],
  );

  return (
    <div
      className={`${styles.wrap} ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      <PieChart width={size} height={size}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={90}
          endAngle={-270}
          stroke="none"
          cornerRadius={rounded ? thickness / 2 : 0}
          isAnimationActive
          animationDuration={animationDuration}
          animationEasing="ease-out"
        >
          <Cell fill={color} />
          <Cell fill={trackColor} />
        </Pie>
      </PieChart>

      {children && <div className={styles.center}>{children}</div>}
    </div>
  );
};

export default CircularProgressChart;
