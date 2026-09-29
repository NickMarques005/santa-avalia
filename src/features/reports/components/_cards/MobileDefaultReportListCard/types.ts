import { ReportItem } from "@/features/reports/types/report.types";
import type { MuiMenuOption } from "@/shared/mui/components/menu/MuiMenuDropdown/types";

export interface MobileDefaultReportListCardProps {
  report: ReportItem;
  className?: string;
  onClick?: () => void;
  menuOptions?: MuiMenuOption[];
  cardHeight?: number | string;
}
