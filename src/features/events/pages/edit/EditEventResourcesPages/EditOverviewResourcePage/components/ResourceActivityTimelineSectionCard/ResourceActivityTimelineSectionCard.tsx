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
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import styles from "./ResourceActivityTimelineSectionCard.module.scss";
import { RESOURCE_ACTIVITY_PERIOD_OPTIONS } from "@/features/events/constants/eventResourceActivity.options";
import { useResourceActivityTimeline } from "../../hooks/useResourceActivityTimeline";
import ResourceActivityTooltip from "./components/ResourceActivityTooltip";
import { LuActivity } from "react-icons/lu";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";

interface ResourceActivityTimelineSectionCardProps {
  eventId: string;
}

const ResourceActivityTimelineSectionCard: React.FC<
  ResourceActivityTimelineSectionCardProps
> = ({ eventId }) => {
  const { points, total, period, periodLabel, setPeriod } =
    useResourceActivityTimeline(eventId, "last7days");

  return (
    <PageSectionCard
      title="Atividade dos recursos"
      headerClassName={styles.customSectionHeader}
      headerRight={
        <SelectDropdown
          options={RESOURCE_ACTIVITY_PERIOD_OPTIONS}
          selected={period}
          onChange={withDefinedOnly(setPeriod)}
          variant="none"
        />
      }
    >
      <div className={styles.wrapper}>
        <div className={styles.contentRow}>
          <div className={styles.summary}>
            <div className={styles.iconTile}>
              <LuActivity size={20} />
            </div>
            <div className={styles.summaryInfo}>
              <span className={styles.totalCount}>{total}</span>
              <span className={styles.totalLabel}>
                atividades registradas {periodLabel}
              </span>
            </div>
          </div>

          <div className={styles.chartWrap}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={points}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="resourceActivityGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.22} />
                    <stop offset="90%" stopColor="#ef4444" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f4f4f5"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: "#a1a1aa" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 12, fill: "#a1a1aa" }}
                  axisLine={false}
                  tickLine={false}
                  width={28}
                />
                <Tooltip
                  content={<FloatingChartTooltip content={<ResourceActivityTooltip />} />}
                  cursor={{
                    stroke: "#ef4444",
                    strokeWidth: 1,
                    strokeDasharray: "4 3",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  fill="url(#resourceActivityGrad)"
                  dot={{ r: 0 }}
                  activeDot={{
                    r: 6,
                    fill: "#ffffff",
                    strokeWidth: 2,
                    stroke: "#ef4444",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </PageSectionCard>
  );
};

export default ResourceActivityTimelineSectionCard;
