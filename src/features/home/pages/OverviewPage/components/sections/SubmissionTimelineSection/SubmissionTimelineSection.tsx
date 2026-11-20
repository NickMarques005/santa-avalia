import React from "react";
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
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import ChartTooltip from "@/shared/components/overlay/tooltip/ChartTooltip/ChartTooltip";
import { TIMELINE_PERIOD_OPTIONS } from "@/features/home/constants/timelinePeriodOptions";
import styles from "./SubmissionTimelineSection.module.scss";
import { BsSendCheck } from "react-icons/bs";
import { useSubmissionTimeline } from "./hooks/useSubmissionTimeline";

const SubmissionTimelineSection: React.FC = () => {
  const { points, total, period, periodLabel, setPeriod, isLoading } =
    useSubmissionTimeline("last30days");

  return (
    <HomeCardSection
      header={{
        title: "Submissões",
        subtitle: "Ritmo de envio nos eventos que você gerencia",
        actionSlot: (
          <SelectDropdown
            options={TIMELINE_PERIOD_OPTIONS}
            selected={period}
            onChange={setPeriod}
            variant="red"
          />
        ),
      }}
      className={styles.card}
    >
      <div className={styles.timelineWrapper}>
        <div className={styles.summary}>
          <div className={styles.iconWrapper}>
            <BsSendCheck size={24} />
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.totalLabel}>
              Total de submissões {periodLabel}
            </span>
            <span className={styles.totalCount}>{isLoading ? "—" : total}</span>
          </div>
        </div>

        <div className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={points}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="submGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e72a2a" stopOpacity={0.25} />
                  <stop offset="85%" stopColor="#d74949" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f3f4f6"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={<FloatingChartTooltip content={
                  <ChartTooltip
                    formatEntry={(p) => ({
                      label: "submissões",
                      value: p.value,
                      color: "#d93131",
                    })}
                  />
                } />}
                cursor={{
                  stroke: "#b91c1c",
                  strokeWidth: 1,
                  strokeDasharray: "4 2",
                }}
              />
              <Area
                type="monotone"
                dataKey="submissions"
                stroke="#d93131"
                strokeWidth={3.5}
                fill="url(#submGrad)"
                dot={{ r: 0 }}
                activeDot={{
                  r: 7.5,
                  fill: "#fff",
                  strokeWidth: 2,
                  stroke: "#d93131",
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </HomeCardSection>
  );
};

export default SubmissionTimelineSection;
