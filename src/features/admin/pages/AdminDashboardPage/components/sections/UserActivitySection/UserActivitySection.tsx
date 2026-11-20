import React from "react";
import {
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TooltipProps,
} from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { TIMELINE_PERIOD_OPTIONS } from "@/features/home/constants/timelinePeriodOptions";
import { useUserActivityTimeline } from "../../../hooks/useUserActivityTimeline";
import styles from "./UserActivitySection.module.scss";
import { LuFilePen, LuLogIn } from "react-icons/lu";
import { GoPeople } from "react-icons/go";
import {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";

interface TooltipEntry {
  key: string;
  label: string;
  color: string;
}

const TOOLTIP_ENTRIES: TooltipEntry[] = [
  { key: "logins", label: "Logins", color: "#9e24fc" },
  { key: "activeUsers", label: "Usuários ativos", color: "#4970fb" },
  { key: "formsEdited", label: "Formulários editados", color: "#72a1da" },
];

const ActivityTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({
  active,
  payload,
  label,
}) => {
  if (!active || !payload?.length) return null;

  return (
    <div className={styles.tooltip}>
      <span className={styles.tooltipLabel}>{label}</span>
      {TOOLTIP_ENTRIES.map(({ key, label: name, color }) => {
        const found = payload.find((p) => p.dataKey === key);
        if (!found) return null;
        return (
          <div key={key} className={styles.tooltipRow}>
            <span className={styles.tooltipDot} style={{ background: color }} />
            <span className={styles.tooltipName}>{name}</span>
            <span className={styles.tooltipValue}>{found.value}</span>
          </div>
        );
      })}
    </div>
  );
};

const UserActivitySection: React.FC = () => {
  const { points, stats, period, setPeriod, isLoading } =
    useUserActivityTimeline("last7days");

  const val = (n: number) => (isLoading ? "—" : n);

  return (
    <DashboardCardSection
      header={{
        title: "Atividade de usuários",
        subtitle: "Sessões e interações no período",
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
          <div className={styles.summaryCard}>
            <div className={styles.iconWrapper}>
              <LuLogIn size={20} />
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Logins</span>
              <span className={styles.summaryValue}>
                {val(stats.totalLogins)}
              </span>
            </div>
          </div>

          <div className={styles.summaryCard}>
            <div className={`${styles.iconWrapper} ${styles.iconMid}`}>
              <GoPeople size={20} />
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Usuários ativos</span>
              <span className={styles.summaryValue}>
                {val(stats.totalActiveUsers)}
              </span>
            </div>
          </div>

          <div className={styles.summaryCard}>
            <div className={`${styles.iconWrapper} ${styles.iconLight}`}>
              <LuFilePen size={20} />
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Formulários editados</span>
              <span className={styles.summaryValue}>
                {val(stats.totalFormsEdited)}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span
              className={styles.legendSolid}
              style={{ background: "#9e24fc" }}
            />
            Logins
          </span>
          <span className={styles.legendItem}>
            <span
              className={styles.legendSolid}
              style={{ background: "#4970fb" }}
            />
            Usuários ativos
          </span>
          <span className={styles.legendItem}>
            <span
              className={styles.legendDashed}
              style={{ borderColor: "#72a1da" }}
            />
            Formulários editados
          </span>
        </div>

        <div className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={points}
              margin={{ top: 8, right: 4, left: -20, bottom: 0 }}
              barGap={0}
              barCategoryGap="40%"
            >
              <defs>
                <linearGradient id="loginsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9e24fc" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="#9e24fc" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient
                  id="activeUsersGrad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#4970fb" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="#4970fb" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="formsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#72a1da" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#72a1da" stopOpacity={0.01} />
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
                content={<FloatingChartTooltip content={<ActivityTooltip />} />}
                cursor={{ fill: "rgba(37,99,235,0.04)" }}
              />

              <Area
                type="monotone"
                dataKey="formsEdited"
                stroke="#72a1da"
                strokeWidth={1.5}
                strokeDasharray="5 4"
                fill="url(#formsGrad)"
                dot={false}
                activeDot={{
                  r: 4,
                  fill: "#fff",
                  stroke: "#72a1da",
                  strokeWidth: 2,
                }}
              />

              <Area
                type="monotone"
                dataKey="activeUsers"
                stroke="#4970fb"
                strokeWidth={2}
                fill="url(#activeUsersGrad)"
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#fff",
                  stroke: "#4970fb",
                  strokeWidth: 2,
                }}
              />

              <Area
                type="monotone"
                dataKey="logins"
                stroke="#9e24fc"
                strokeWidth={2.5}
                fill="url(#loginsGrad)"
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#fff",
                  stroke: "#9e24fc",
                  strokeWidth: 2,
                }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardCardSection>
  );
};

export default UserActivitySection;
