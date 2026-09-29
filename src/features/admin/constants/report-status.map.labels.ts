import { LuClock, LuLoader, LuCircleCheck, LuArchive, LuBan, LuCircleX } from "react-icons/lu";
import { IconType } from "react-icons";
import { ReportStatus } from "@/features/reports/types/report.types";

interface ReportStatusConfig {
  label: string;
  color: string;
  bg: string;
  border: string;
  iconCompact: IconType;
}

// Alinhado ao ciclo de vida canônico (progress/RDN-reports-postevento.md §4):
// requested -> generating -> ready -> (persisted | expired) / failed
export const REPORT_STATUS_CONFIG: Record<ReportStatus, ReportStatusConfig> = {
  requested: {
    label: "Solicitado",
    color: "#64748b",
    bg: "rgba(100,116,139,0.08)",
    border: "rgba(100,116,139,0.25)",
    iconCompact: LuClock,
  },
  generating: {
    label: "Gerando",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.25)",
    iconCompact: LuLoader,
  },
  ready: {
    label: "Pronto",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.25)",
    iconCompact: LuCircleCheck,
  },
  persisted: {
    label: "Salvo",
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.25)",
    iconCompact: LuArchive,
  },
  expired: {
    label: "Expirado",
    color: "#94a3b8",
    bg: "rgba(148,163,184,0.08)",
    border: "rgba(148,163,184,0.25)",
    iconCompact: LuBan,
  },
  failed: {
    label: "Falhou",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.25)",
    iconCompact: LuCircleX,
  },
};