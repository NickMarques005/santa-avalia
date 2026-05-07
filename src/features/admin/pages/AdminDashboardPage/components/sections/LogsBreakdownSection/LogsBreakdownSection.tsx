import React, { useMemo } from "react";
import { LuInfo, LuTriangleAlert, LuCircleX, LuBug } from "react-icons/lu";
import {
  SystemLog,
  LogLevel,
  LogContext,
} from "@/shared/types/features/logs/log.types";
import styles from "./LogsBreakdownSection.module.scss";

interface LogsBreakdownSectionProps {
  logs: SystemLog[];
}

const LEVEL_CONFIG: Record<
  LogLevel,
  {
    label: string;
    color: string;
    bg: string;
    border: string;
    track: string;
    fill: string;
    icon: React.FC<{ size?: number }>;
  }
> = {
  info: {
    label: "Info",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
    track: "#dbeafe",
    fill: "#2563eb",
    icon: LuInfo,
  },
  warn: {
    label: "Warn",
    color: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a",
    track: "#fef3c7",
    fill: "#f59e0b",
    icon: LuTriangleAlert,
  },
  error: {
    label: "Error",
    color: "#dc2626",
    bg: "#fff1f2",
    border: "#fecaca",
    track: "#fee2e2",
    fill: "#ef4444",
    icon: LuCircleX,
  },
  debug: {
    label: "Debug",
    color: "#64748b",
    bg: "#f8fafc",
    border: "#e2e8f0",
    track: "#f1f5f9",
    fill: "#94a3b8",
    icon: LuBug,
  },
};

const CONTEXT_LABELS: Record<LogContext, string> = {
  form: "Formulários",
  evaluation: "Avaliações",
  event: "Eventos",
  solicitation: "Solicitações",
  user: "Usuários",
  authentication: "Autenticação",
  notification: "Notificações",
};

const CONTEXT_COLORS: Record<LogContext, string> = {
  form: "#6366f1",
  evaluation: "#0ea5e9",
  event: "#10b981",
  solicitation: "#f59e0b",
  user: "#8b5cf6",
  authentication: "#ec4899",
  notification: "#64748b",
};

const LogsBreakdownSection: React.FC<LogsBreakdownSectionProps> = ({
  logs,
}) => {
  const levelCounts = useMemo(() => {
    const counts: Record<LogLevel, number> = {
      info: 0,
      warn: 0,
      error: 0,
      debug: 0,
    };
    logs.forEach((l) => counts[l.level]++);
    return counts;
  }, [logs]);

  const maxLevel = useMemo(
    () => Math.max(...Object.values(levelCounts), 1),
    [levelCounts],
  );

  const contextData = useMemo(() => {
    const map = new Map<LogContext, number>();
    logs.forEach((l) => map.set(l.context, (map.get(l.context) ?? 0) + 1));
    return Array.from(map.entries())
      .map(([ctx, count]) => ({
        ctx,
        label: CONTEXT_LABELS[ctx],
        color: CONTEXT_COLORS[ctx],
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [logs]);

  const maxCtx = useMemo(
    () => Math.max(...contextData.map((d) => d.count), 1),
    [contextData],
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.cardTitle}>Por nível</span>
          <span className={styles.cardTotal}>{logs.length} total</span>
        </div>
        <div className={styles.levelList}>
          {(["error", "warn", "info", "debug"] as LogLevel[]).map((level) => {
            const cfg = LEVEL_CONFIG[level];
            const Icon = cfg.icon;
            const count = levelCounts[level];
            const pct = (count / maxLevel) * 100;
            return (
              <div key={level} className={styles.levelRow}>
                <div className={styles.levelLeft}>
                  <span
                    className={styles.levelIconWrap}
                    style={{ background: cfg.bg, color: cfg.color }}
                  >
                    <Icon size={11} />
                  </span>
                  <span className={styles.levelLabel}>{cfg.label}</span>
                </div>
                <div className={styles.levelBar}>
                  <div
                    className={styles.levelTrack}
                    style={{ background: cfg.track }}
                  >
                    <div
                      className={styles.levelFill}
                      style={{ width: `${pct}%`, background: cfg.fill }}
                    />
                  </div>
                </div>
                <span
                  className={styles.levelCount}
                  style={{ color: cfg.color }}
                >
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.cardTitle}>Por contexto</span>
          <span className={styles.cardTotal}>{contextData.length} ativos</span>
        </div>
        <div className={styles.contextList}>
          {contextData.map(({ ctx, label, color, count }) => {
            const pct = (count / maxCtx) * 100;
            return (
              <div key={ctx} className={styles.contextRow}>
                <div className={styles.contextLeft}>
                  <span
                    className={styles.contextDot}
                    style={{ background: color }}
                  />
                  <span className={styles.contextLabel}>{label}</span>
                </div>
                <div className={styles.contextBar}>
                  <div className={styles.contextTrack}>
                    <div
                      className={styles.contextFill}
                      style={{ width: `${pct}%`, background: color }}
                    />
                  </div>
                </div>
                <span className={styles.contextCount}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LogsBreakdownSection;
