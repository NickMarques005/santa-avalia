import { LuShieldCheck, LuShieldAlert, LuTriangleAlert } from "react-icons/lu";
import type { IconType } from "react-icons";
import type { SystemHealthStatus } from "@/shared/types/features/system/system-overview.types";

export interface StatusConfigEntry {
  label: string;
  color: string;
  colorDark: string;
  icon: IconType;
  gradient: string;
}

export const SYSTEM_STATUS_CONFIG: Record<SystemHealthStatus, StatusConfigEntry> = {
  healthy: {
    label: "Saudável",
    color: "#22c55e",
    colorDark: "#15803d",
    icon: LuShieldCheck,
    gradient:
      "linear-gradient(120deg, rgba(18,134,68,0.72) 0%, rgba(37,235,123,0.45) 55%, rgba(59,184,246,0.55) 100%)",
  },
  warning: {
    label: "Degradado",
    color: "#f59e0b",
    colorDark: "#b45309",
    icon: LuTriangleAlert,
    gradient:
      "linear-gradient(120deg, rgba(230,111,0,0.72) 0%, rgba(231,136,12,0.45) 55%, rgba(18,139,239,0.55) 100%)",
  },
  critical: {
    label: "Crítico",
    color: "#ef4444",
    colorDark: "#b91c1c",
    icon: LuShieldAlert,
    gradient:
      "linear-gradient(120deg, rgba(152,0,0,0.72) 0%, rgba(235,37,83,0.45) 55%, rgba(246,96,59,0.55) 100%)",
  },
};