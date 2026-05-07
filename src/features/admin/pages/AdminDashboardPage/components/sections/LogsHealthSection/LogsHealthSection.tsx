import React, { useMemo } from "react";
import {
  LuShieldCheck,
  LuShieldAlert,
  LuShieldX,
  LuClock,
  LuActivity,
  LuTriangleAlert,
} from "react-icons/lu";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import {
  LogsHealthData,
  SystemHealthStatus,
} from "@/shared/types/features/logs/logs-health.types";
import styles from "./LogsHealthSection.module.scss";
import { mockLogsHealthData } from "@/shared/mocks/adminLogsHealthMockData";
import { IconType } from "react-icons";

const STATUS_CONFIG: Record<
  SystemHealthStatus,
  {
    label: string;
    color: string;
    bg: string;
    border: string;
    icon: IconType;
  }
> = {
  stable: {
    label: "Estável",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
    icon: LuShieldCheck,
  },
  warning: {
    label: "Atenção",
    color: "#f59e0b",
    bg: "#fff8de",
    border: "#fcd34d",
    icon: LuShieldAlert,
  },
  critical: {
    label: "Crítico",
    color: "#ef4444",
    bg: "#ffe0e2",
    border: "#fca5a5",
    icon: LuShieldX,
  },
};

function formatMinutes(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (diff < 60) return `${diff} min atrás`;
  const h = Math.floor(diff / 60);
  return `${h}h atrás`;
}

const LogsHealthSection: React.FC = () => {
  const data: LogsHealthData = mockLogsHealthData;
  const cfg = STATUS_CONFIG[data.status];
  const Icon = cfg.icon;

  const metrics = useMemo(
    () => [
      {
        icon: LuActivity,
        label: "Taxa de erro",
        value: `${data.errorRatePct}%`,
        accent:
          data.errorRatePct > 10
            ? "#ef4444"
            : data.errorRatePct > 5
              ? "#f59e0b"
              : "#2563eb",
      },
      {
        icon: LuClock,
        label: "Intervalo médio entre erros",
        value: formatMinutes(data.avgTimeBetweenErrorsMin),
        accent: "#2563eb",
      },
      {
        icon: LuTriangleAlert,
        label: "Erros nas últimas 24h",
        value: String(data.last24hErrors),
        accent:
          data.last24hErrors > 10
            ? "#ef4444"
            : data.last24hErrors > 4
              ? "#f59e0b"
              : "#22c55e",
      },
    ],
    [data],
  );

  return (
    <DashboardCardSection
      header={{
        title: "Saúde do Sistema",
        subtitle: "Indicadores de estabilidade",
      }}
      className={styles.card}
    >
      <div className={styles.body}>
        {/* Status badge */}
        <div
          className={styles.statusRow}
          style={{ background: cfg.bg, borderColor: cfg.border }}
        >
          <Icon size={18} style={{ color: cfg.color, flexShrink: 0 }} />
          <div className={styles.statusText}>
            <span className={styles.statusLabel} style={{ color: cfg.color }}>
              {cfg.label}
            </span>
            <span className={styles.statusSub}>
              Último erro: {timeAgo(data.lastErrorAt)}
            </span>
          </div>
          <div className={styles.uptimeBadge}>{data.uptimeHours}h uptime</div>
        </div>

        {/* Metrics */}
        <div className={styles.metrics}>
          {metrics.map((m) => {
            const MIcon = m.icon;
            return (
              <div key={m.label} className={styles.metricRow}>
                <div
                  className={styles.metricIcon}
                  style={{ color: m.accent, background: `${m.accent}14` }}
                >
                  <MIcon size={13} />
                </div>
                <span className={styles.metricLabel}>{m.label}</span>
                <span
                  className={styles.metricValue}
                  style={{ color: m.accent }}
                >
                  {m.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* 24h bar */}
        <div className={styles.barBlock}>
          <div className={styles.barLabel}>
            <span>Últimas 24h</span>
            <span>
              {data.last24hErrors} erros · {data.last24hWarns} avisos
            </span>
          </div>
          <div className={styles.barTrack}>
            <div
              className={styles.barFillError}
              style={{
                width: `${Math.min(100, (data.last24hErrors / (data.last24hErrors + data.last24hWarns)) * 100)}%`,
              }}
            />
            <div
              className={styles.barFillWarn}
              style={{
                width: `${Math.min(100, (data.last24hWarns / (data.last24hErrors + data.last24hWarns)) * 100)}%`,
              }}
            />
          </div>
        </div>
      </div>
    </DashboardCardSection>
  );
};

export default LogsHealthSection;
