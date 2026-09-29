import {
  LuClipboardCheck,
  LuFolderOpen,
  LuCalendarDays,
  LuChartBarBig,
} from "react-icons/lu";
import { IconType } from "react-icons";
import { ReportType } from "../types/report.types";

// Movido de src/features/admin/pages/AdminDashboardPage/constants/
// reportType.config.ts — passou a ser consumido também pelo painel de
// pós-evento (src/features/events), então virou constante compartilhada da
// feature, mesmo padrão de reportBlockCatalog.ts.
export interface ReportTypeConfig {
  label: string;
  sublabel: string;
  icon: IconType;
  accent: string;
  accentLight: string;
  accentGlow: string;
  trackColor: string;
  accentRgb: string;
}

export const TYPE_CONFIG: Record<ReportType, ReportTypeConfig> = {
  evaluation: {
    label: "Avaliação",
    sublabel: "Por avaliador",
    icon: LuClipboardCheck,
    accent: "#2563eb",
    accentLight: "#93c5fd",
    accentGlow: "rgba(37,99,235,0.18)",
    trackColor: "rgba(37,99,235,0.08)",
    accentRgb: "37,99,235",
  },
  project: {
    label: "Projeto",
    sublabel: "Consolidado",
    icon: LuFolderOpen,
    accent: "#7c3aed",
    accentLight: "#c4b5fd",
    accentGlow: "rgba(124,58,237,0.18)",
    trackColor: "rgba(124,58,237,0.08)",
    accentRgb: "124,58,237",
  },
  event: {
    label: "Evento",
    sublabel: "Visão geral",
    icon: LuCalendarDays,
    accent: "#0891b2",
    accentLight: "#67e8f9",
    accentGlow: "rgba(8,145,178,0.18)",
    trackColor: "rgba(8,145,178,0.08)",
    accentRgb: "8,145,178",
  },
  comparative: {
    label: "Comparativo",
    sublabel: "Ranking",
    icon: LuChartBarBig,
    accent: "#d97706",
    accentLight: "#fde68a",
    accentGlow: "rgba(217,119,6,0.18)",
    trackColor: "rgba(217,119,6,0.08)",
    accentRgb: "217,119,6",
  },
};
