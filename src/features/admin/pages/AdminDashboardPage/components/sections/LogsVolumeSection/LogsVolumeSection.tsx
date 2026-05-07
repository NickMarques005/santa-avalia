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
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { LogLevel } from "@/shared/types/features/logs/log.types";
import styles from "./LogsVolumeSection.module.scss";
import {
  LEVEL_COLORS,
  LEVEL_GRAD,
  PERIOD_OPTIONS,
  useLogsVolumeBehavior,
} from "../../../hooks/useLogsVolumeBehavior";
import VolumeSummaryStrip from "./components/VolumeSummaryStrip";
import VolumeTooltip from "./components/VolumeTooltip";

const LEVELS = ["error", "warn", "info", "debug"] as LogLevel[];

const LogsVolumeSection: React.FC = () => {
  const { period, handlePeriod, points, trend, summary } =
    useLogsVolumeBehavior();

  return (
    <DashboardCardSection
      header={{
        title: "Volume de Logs",
        subtitle: "Distribuição por nível no período",
        actionSlot: (
          <div className={styles.actionsContainer}>
            <SelectDropdown
              options={PERIOD_OPTIONS}
              selected={period}
              onChange={handlePeriod}
              variant="blue"
            />
          </div>
        ),
      }}
      className={styles.card}
    >
      <div className={styles.wrapper}>
        <VolumeSummaryStrip
          total={summary.total}
          trend={trend}
          levelCounts={summary.byLevel}
        />

        <div className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={points}
              margin={{ top: 6, right: 4, left: -22, bottom: 0 }}
            >
              <defs>
                {LEVELS.map((lvl) => (
                  <linearGradient
                    key={lvl}
                    id={LEVEL_GRAD[lvl]}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={LEVEL_COLORS[lvl]}
                      stopOpacity={0.18}
                    />
                    <stop
                      offset="100%"
                      stopColor={LEVEL_COLORS[lvl]}
                      stopOpacity={0.01}
                    />
                  </linearGradient>
                ))}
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
                content={<VolumeTooltip />}
                cursor={{ fill: "rgba(37,99,235,0.04)" }}
              />
              <Area
                type="monotone"
                dataKey="debug"
                stroke={LEVEL_COLORS.debug}
                strokeWidth={1.5}
                strokeDasharray="4 3"
                fill={`url(#${LEVEL_GRAD.debug})`}
                dot={false}
                activeDot={{
                  r: 4,
                  fill: "#fff",
                  stroke: LEVEL_COLORS.debug,
                  strokeWidth: 2,
                }}
              />
              <Area
                type="monotone"
                dataKey="info"
                stroke={LEVEL_COLORS.info}
                strokeWidth={2}
                fill={`url(#${LEVEL_GRAD.info})`}
                dot={false}
                activeDot={{
                  r: 4,
                  fill: "#fff",
                  stroke: LEVEL_COLORS.info,
                  strokeWidth: 2,
                }}
              />
              <Area
                type="monotone"
                dataKey="warn"
                stroke={LEVEL_COLORS.warn}
                strokeWidth={2}
                fill={`url(#${LEVEL_GRAD.warn})`}
                dot={false}
                activeDot={{
                  r: 4,
                  fill: "#fff",
                  stroke: LEVEL_COLORS.warn,
                  strokeWidth: 2,
                }}
              />
              <Area
                type="monotone"
                dataKey="error"
                stroke={LEVEL_COLORS.error}
                strokeWidth={2.5}
                fill={`url(#${LEVEL_GRAD.error})`}
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#fff",
                  stroke: LEVEL_COLORS.error,
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.legend}>
          {LEVELS.map((lvl) => (
            <span key={lvl} className={styles.legendItem}>
              {lvl === "debug" ? (
                <span
                  className={styles.legendDashed}
                  style={{ borderColor: LEVEL_COLORS[lvl] }}
                />
              ) : (
                <span
                  className={styles.legendSolid}
                  style={{ background: LEVEL_COLORS[lvl] }}
                />
              )}
              {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
            </span>
          ))}
        </div>
      </div>
    </DashboardCardSection>
  );
};

export default LogsVolumeSection;
