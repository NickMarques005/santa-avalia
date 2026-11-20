import { useId } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, YAxis } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import ChartPointTooltip from "@/shared/components/overlay/tooltip/ChartPointTooltip";

export interface SparklinePoint {
  at: string;
  /** `null` = sem dado naquele ponto (buraco na linha, ou ligado aos vizinhos com `connectNulls`). */
  value: number | null;
}

interface SparklineProps {
  data: SparklinePoint[];
  color: string;
  /** Número em px ou valor CSS ("100%" ocupa a altura do container). */
  height?: number | string;
  formatValue?: (value: number) => string;
  /** Rótulo do ponto no tooltip, a partir de `at`. Padrão: horário (HH:mm). */
  formatLabel?: (at: string) => string;
  /** Texto do tooltip para ponto sem dado. */
  emptyLabel?: string;
  connectNulls?: boolean;
  className?: string;
}

const formatTime = (at: string) =>
  new Date(at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

/** Mini gráfico de área sem eixos, para tendência rápida dentro de cards, com tooltip por ponto. */
export default function Sparkline({
  data,
  color,
  height = 40,
  formatValue = String,
  formatLabel = formatTime,
  emptyLabel = "Sem dado",
  connectNulls = false,
  className,
}: SparklineProps) {
  const gradientId = useId();

  if (data.filter((point) => point.value !== null).length < 2) return null;

  return (
    <div className={className} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 2, bottom: 2, left: 2 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.22} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis hide domain={["dataMin", "dataMax"]} />
          <Tooltip
            cursor={{ stroke: color, strokeOpacity: 0.3 }}
            content={<FloatingChartTooltip content={({ active, payload }) => {
              const point = payload?.[0]?.payload as SparklinePoint | undefined;
              if (!active || !point) return null;
              return (
                <ChartPointTooltip
                  value={point.value === null ? emptyLabel : formatValue(point.value)}
                  label={formatLabel(point.at)}
                />
              );
            }} />}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.75}
            fill={`url(#${gradientId})`}
            connectNulls={connectNulls}
            dot={false}
            activeDot={{ r: 3, strokeWidth: 0, fill: color }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
