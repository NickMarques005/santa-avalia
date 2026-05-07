import { LuActivity, LuHardDrive, LuTriangleAlert } from "react-icons/lu";
import type { IconType } from "react-icons";
import type { SystemHealthStatus } from "@/shared/types/features/system/system-overview.types";

export const METRIC_ICON: Record<string, IconType> = {
  logs: LuActivity,
  errorRate: LuTriangleAlert,
  storage: LuHardDrive,
};

export const LOG_SPARK_DATA = [
  { day: "Seg", value: 42 },
  { day: "Ter", value: 58 },
  { day: "Qua", value: 37 },
  { day: "Qui", value: 71 },
  { day: "Sex", value: 65 },
  { day: "Sáb", value: 29 },
  { day: "Dom", value: 82 },
];

export interface LogStatusColors {
  stroke: string;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  glowLeft: string;
  glowRight: string;
}

export const LOG_STATUS_COLOR: Record<SystemHealthStatus, LogStatusColors> = {
  healthy: {
    stroke: "#4ade80",
    iconBg: "rgba(74,222,128,0.2)",
    iconBorder: "rgba(74,222,128,0.35)",
    iconColor: "#bbf7d0",
    glowLeft: "rgba(59,130,246,0.4)",
    glowRight: "rgba(74,222,128,0.35)",
  },
  warning: {
    stroke: "#fb923c",
    iconBg: "rgba(251,146,60,0.2)",
    iconBorder: "rgba(251,146,60,0.35)",
    iconColor: "#fed7aa",
    glowLeft: "rgba(59,130,246,0.4)",
    glowRight: "rgba(251,146,60,0.35)",
  },
  critical: {
    stroke: "#f87171",
    iconBg: "rgba(248,113,113,0.2)",
    iconBorder: "rgba(248,113,113,0.35)",
    iconColor: "#fca5a5",
    glowLeft: "rgba(59,130,246,0.4)",
    glowRight: "rgba(248,113,113,0.35)",
  },
};