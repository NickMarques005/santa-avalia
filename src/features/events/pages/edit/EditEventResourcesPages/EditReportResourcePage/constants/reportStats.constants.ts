import { IconType } from "react-icons";
import { LuCalendarClock, LuFileText, LuFlag, LuHardDrive } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";

export type ReportStatKey = "total" | "manual" | "scheduled" | "auto" | "size";

export interface ReportStatConfig {
  key: ReportStatKey;
  icon: IconType;
  label: string;
}

export const REPORT_STATS_CONFIG: ReportStatConfig[] = [
  { key: "total", icon: LuFileText, label: "relatórios" },
  { key: "manual", icon: FaRegUser, label: "manuais" },
  { key: "scheduled", icon: LuCalendarClock, label: "agendados" },
  { key: "auto", icon: LuFlag, label: "ao encerrar" },
  { key: "size", icon: LuHardDrive, label: "armazenados" },
];
