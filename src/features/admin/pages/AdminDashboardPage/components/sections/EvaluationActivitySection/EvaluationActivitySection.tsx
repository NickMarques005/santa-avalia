import React from "react";
import { BsSendCheck, BsGraphUp, BsLightning } from "react-icons/bs";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import ChartTooltip from "@/shared/components/overlay/tooltip/ChartTooltip/ChartTooltip";
import { TIMELINE_PERIOD_OPTIONS } from "@/features/home/constants/timelinePeriodOptions";
import styles from "./EvaluationActivitySection.module.scss";
import { useEvaluationAdminActivityTimeline } from "../../../hooks/useEvaluationAdminActivityTimeline";

const EvaluationActivitySection: React.FC = () => {
  const { points, stats, period, periodLabel, setPeriod, isLoading } =
    useEvaluationAdminActivityTimeline("last7days");

  const fmt = (n: number) => (isLoading ? "—" : n);

  return (
    <DashboardCardSection
      header={{
        title: "Atividade de avaliações",
        subtitle: "Submissões no sistema",
        actionSlot: (
          <SelectDropdown
            options={TIMELINE_PERIOD_OPTIONS}
            selected={period}
            onChange={setPeriod}
            variant="blue"
          />
        ),
      }}
      className={styles.card}
    >
      <div className={styles.wrapper}>
        <div className={styles.summaryRow}>
          {/* Total */}
          <div className={styles.summaryCard}>
            <div className={styles.iconWrapper}>
              <BsSendCheck size={18} />
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Total {periodLabel}</span>
              <span className={styles.summaryValue}>{fmt(stats.total)}</span>
            </div>
          </div>

          {/* Média/dia */}
          <div className={styles.summaryCard}>
            <div className={`${styles.iconWrapper} ${styles.iconGreen}`}>
              <BsGraphUp size={18} />
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Média/dia</span>
              <span className={styles.summaryValue}>
                {isLoading ? "—" : stats.avgPerDay.toFixed(1)}
              </span>
            </div>
          </div>

          {/* Pico */}
          <div className={styles.summaryCard}>
            <div className={`${styles.iconWrapper} ${styles.iconAmber}`}>
              <BsLightning size={18} />
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Pico</span>
              <div className={styles.valueContainer}>
                <span className={styles.summaryValue}>
                  {isLoading || !stats.peak ? "—" : `${stats.peak.value}`}
                </span>
                {!isLoading && stats.peak && (
                  <span className={styles.summaryMeta}>
                    em {stats.peak.label}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={points}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="adminActivityGrad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                  <stop offset="85%" stopColor="#3b82f6" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f0f4f8"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={<FloatingChartTooltip content={
                  <ChartTooltip
                    formatEntry={(p) => ({
                      label: "submissões",
                      value: p.value,
                      color: "#2563eb",
                    })}
                  />
                } />}
                cursor={{
                  stroke: "#1d4ed8",
                  strokeWidth: 1,
                  strokeDasharray: "4 2",
                }}
              />
              <Area
                type="monotone"
                dataKey="submissions"
                stroke="#2563eb"
                strokeWidth={3}
                fill="url(#adminActivityGrad)"
                dot={{ r: 0 }}
                activeDot={{
                  r: 7,
                  fill: "#fff",
                  strokeWidth: 2,
                  stroke: "#2563eb",
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardCardSection>
  );
};

export default EvaluationActivitySection;
