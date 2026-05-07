import { LuFileText, LuDownload } from "react-icons/lu";
import { IconType } from "react-icons";
import { ReportStatus } from "@/shared/types/features/report/report.types";

interface ReportStatusConfig {
  label: string;
  color: string;
  bg: string;
  border: string;
  iconCompact: IconType;
}

export const REPORT_STATUS_CONFIG: Record<ReportStatus, ReportStatusConfig> = {
  generated: {
    label: "Gerado",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.25)",
    iconCompact: LuFileText,
  },
  exported: {
    label: "Exportado",
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.25)",
    iconCompact: LuDownload,
  },
};