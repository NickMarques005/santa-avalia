import { IconType } from "react-icons";
import { LuCalendarClock, LuFileText, LuFlag, LuHardDrive, LuUser } from "react-icons/lu";

export type ReportStatKey = "total" | "manual" | "scheduled" | "auto" | "size";

export interface ReportStatConfig {
  key: ReportStatKey;
  icon: IconType;
  label: string;
}

export const REPORT_STATS_CONFIG: ReportStatConfig[] = [
  { key: "total", icon: LuFileText, label: "relatórios" },
  { key: "manual", icon: LuUser, label: "manuais" },
  { key: "scheduled", icon: LuCalendarClock, label: "agendados" },
  { key: "auto", icon: LuFlag, label: "ao encerrar" },
  { key: "size", icon: LuHardDrive, label: "armazenados" },
];
