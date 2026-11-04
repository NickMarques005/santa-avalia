import React, { useId } from "react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import type { OverviewSparkPoint } from "@/features/evaluations/types/evaluation.overview.types";

interface SparklineProps {
  points: OverviewSparkPoint[];
  color: string;
}

// Mini gráfico de tendência (sem eixos/tooltip). Pontos sem dado (null) viram lacuna ligada pela linha vizinha.
const Sparkline: React.FC<SparklineProps> = ({ points, color }) => {
  const gradientId = useId();
  const data = points.map((point) => ({ at: point.at, value: point.value }));
  if (data.filter((point) => point.value !== null).length < 2) return null;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 4, right: 2, bottom: 2, left: 2 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.28} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          connectNulls
          dot={false}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default Sparkline;
