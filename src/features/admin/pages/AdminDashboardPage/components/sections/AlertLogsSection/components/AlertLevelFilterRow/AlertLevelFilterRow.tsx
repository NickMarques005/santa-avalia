import React from "react";
import { LuShieldAlert, LuTriangleAlert, LuInfo, LuBug } from "react-icons/lu";
import { LogLevel } from "@/shared/types/features/logs/log.types";
import styles from "./AlertLevelFilterRow.module.scss";
import { AlertLogsCounts } from "@/features/admin/pages/AdminDashboardPage/hooks/useAlertLogsFilter";
import { IconType } from "react-icons";

interface LevelMeta {
  label: string;
  color: string;
  bg: string;
  border: string;
  activeBg: string;
  icon: IconType;
}

const LEVEL_META: Record<LogLevel, LevelMeta> = {
  error: {
    label: "Error",
    color: "#ef4444",
    bg: "#fff",
    border: "#fca5a5",
    activeBg: "#fff1f1",
    icon: LuShieldAlert,
  },
  warn: {
    label: "Warn",
    color: "#f59e0b",
    bg: "#fff",
    border: "#fcd34d",
    activeBg: "#fffbeb",
    icon: LuTriangleAlert,
  },
  info: {
    label: "Info",
    color: "#3b82f6",
    bg: "#fff",
    border: "#93c5fd",
    activeBg: "#eff6ff",
    icon: LuInfo,
  },
  debug: {
    label: "Debug",
    color: "#94a3b8",
    bg: "#fff",
    border: "#cbd5e1",
    activeBg: "#f8fafc",
    icon: LuBug,
  },
};

const LEVELS: LogLevel[] = ["error", "warn", "info", "debug"];

interface AlertLevelFilterRowProps {
  activeLevel: LogLevel | "all";
  counts: AlertLogsCounts;
  onToggle: (level: LogLevel) => void;
}

const AlertLevelFilterRow: React.FC<AlertLevelFilterRowProps> = ({
  activeLevel,
  counts,
  onToggle,
}) => (
  <div className={styles.row} role="group" aria-label="Filtrar por nível">
    {LEVELS.map((lvl) => {
      const meta = LEVEL_META[lvl];
      const isActive = activeLevel === lvl;
      const count = counts.byLevel[lvl];
      const Icon = meta.icon;

      return (
        <button
          key={lvl}
          type="button"
          className={`${styles.badge} ${isActive ? styles.badgeActive : ""}`}
          style={
            isActive
              ? {
                  background: meta.activeBg,
                  borderColor: meta.border,
                  color: meta.color,
                }
              : {}
          }
          onClick={() => onToggle(lvl)}
          aria-pressed={isActive}
          aria-label={`${meta.label}: ${count} registros`}
        >
          {/* Dot — pulses when active and count > 0 */}
          <span
            className={`${styles.dot} ${isActive && count > 0 ? styles.dotPulse : ""}`}
            style={{ background: meta.color }}
            aria-hidden
          />

          <Icon
            size={14}
            className={styles.icon}
            style={isActive ? { color: meta.color } : {}}
          />

          <span className={styles.label}>{meta.label}</span>

          <span
            className={`${styles.count} ${isActive ? styles.countActive : ""}`}
            style={isActive ? { background: meta.color } : {}}
          >
            {count}
          </span>
        </button>
      );
    })}
  </div>
);

export default AlertLevelFilterRow;
