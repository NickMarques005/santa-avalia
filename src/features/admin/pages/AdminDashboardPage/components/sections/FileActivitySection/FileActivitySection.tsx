import React from "react";
import { LuUpload, LuDownload, LuUser, LuTrendingUp, LuTrendingDown } from "react-icons/lu";
import {
  BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, Cell,
} from "recharts";
import type { TooltipProps } from "recharts";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./FileActivitySection.module.scss";
import { FileActivityData, FileFormat } from "@/shared/types/features/file/file-activity.types";
import { mockFileActivityData } from "@/shared/mocks/adminFileActivityMockData";

const FORMAT_LABEL: Record<FileFormat, string> = {
  pdf: "PDF", csv: "CSV", xlsx: "XLS",
};

const FORMAT_COLOR: Record<FileFormat, string> = {
  pdf:  "#e2edff",
  csv:  "#e2e5ff",
  xlsx: "#f3e2ff",
};

const BarTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      <span className={styles.tooltipLabel}>{label}</span>
      {payload.map((p) => (
        <div key={p.dataKey} className={styles.tooltipRow}>
          <span className={styles.tooltipDot} style={{ background: p.color as string }} />
          <span className={styles.tooltipName}>{p.dataKey === "exports" ? "Exports" : "Imports"}</span>
          <span className={styles.tooltipValue}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const FileActivitySection: React.FC = () => {
  const data: FileActivityData = mockFileActivityData;
  const TrendIcon = data.trend === "up" ? LuTrendingUp : LuTrendingDown;

  return (
    <DashboardCardSection
      header={{
        title: "Atividade de Arquivos",
        subtitle: "Exportações e importações no período",
      }}
      className={styles.card}
    >
      <div className={styles.body}>
        {/* Hero gradient block */}
        <div className={styles.heroBlock}>
          <div className={styles.heroGlow} />

          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <LuDownload size={16} className={styles.heroIcon} />
              <span className={styles.heroValue}>{data.totalExports}</span>
              <span className={styles.heroLabel}>exports</span>
            </div>
            <div className={styles.heroDivider} />
            <div className={styles.heroStat}>
              <LuUpload size={16} className={styles.heroIcon} />
              <span className={styles.heroValue}>{data.totalImports}</span>
              <span className={styles.heroLabel}>imports</span>
            </div>
            <div className={styles.heroDivider} />
            <div className={styles.heroStat}>
              <span className={styles.heroValue}>{data.totalSizeMb} MB</span>
              <span className={styles.heroLabel}>exportado</span>
            </div>
          </div>

          <div className={styles.heroMeta}>
            <div className={styles.trendBadge}>
              <TrendIcon size={13} />
              {data.trendPct}% vs semana anterior
            </div>
            <div className={styles.formatPills}>
              {data.byFormat.map((f) => (
                <span
                  key={f.format}
                  className={styles.formatPill}
                  style={{ "--pill-c": FORMAT_COLOR[f.format] } as React.CSSProperties}
                >
                  {FORMAT_LABEL[f.format]} · {f.pct}%
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bar chart */}
        <div className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.byDay} barSize={7} barGap={2} margin={{ top: 4, right: 0, left: -28, bottom: 0 }}>
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<BarTooltip />} cursor={{ fill: "rgba(37,99,235,0.04)" }} />
              <Bar dataKey="exports" radius={[3, 3, 0, 0]}>
                {data.byDay.map((_, i) => (
                  <Cell key={i} fill="#3b82f6" fillOpacity={0.85} />
                ))}
              </Bar>
              <Bar dataKey="imports" radius={[3, 3, 0, 0]}>
                {data.byDay.map((_, i) => (
                  <Cell key={i} fill="#818cf8" fillOpacity={0.7} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top user */}
        <div className={styles.topUserRow}>
          <LuUser size={15} className={styles.topUserIcon} />
          <span className={styles.topUserText}>
            Maior exportador: <strong>{data.topUser}</strong>
          </span>
          <span className={styles.topUserBadge}>{data.topUserCount} arquivos</span>
        </div>
      </div>
    </DashboardCardSection>
  );
};

export default FileActivitySection;