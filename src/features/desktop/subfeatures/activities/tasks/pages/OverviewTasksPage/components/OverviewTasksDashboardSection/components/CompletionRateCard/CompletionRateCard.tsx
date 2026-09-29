import React from "react";
import classNames from "classnames";
import styles from "./CompletionRateCard.module.scss";
import { LuTrendingUp, LuTrendingDown } from "react-icons/lu";
import { AreaChart, Area, XAxis, ResponsiveContainer } from "recharts";
import { CompletionHistoryPoint } from "@/features/tasks/types/task-overview-summary.types";

interface CompletionRateCardProps {
  rate: number;
  deltaPct: number;
  history: CompletionHistoryPoint[];
  className?: string;
}

const CompletionRateCard: React.FC<CompletionRateCardProps> = ({
  rate,
  deltaPct,
  history,
  className,
}) => {
  const isPositive = deltaPct >= 0;
  const TrendIcon = isPositive ? LuTrendingUp : LuTrendingDown;

  return (
    <div className={classNames(styles.card, className)}>
      <div className={styles.headerRow}>
        <span className={styles.title}>Conclusão dos últimos 7 dias</span>
      </div>

      <div className={styles.valueRow}>
        <span className={styles.rate}>{rate}%</span>
        <span className={isPositive ? styles.deltaPositive : styles.deltaNegative}>
          <TrendIcon size={13} />
          {Math.abs(deltaPct)}% vs. semana anterior
        </span>
      </div>

      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={history} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="completionFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C81E2C" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#C81E2C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#9AA0A6" }}
              dy={8}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#C81E2C"
              strokeWidth={2}
              fill="url(#completionFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CompletionRateCard;