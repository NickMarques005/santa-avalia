import { ReportItem } from "@/features/reports/types/report.types";
import type { MuiMenuOption } from "@/shared/mui/components/menu/MuiMenuDropdown/types";

export interface DefaultReportGridCardProps {
  report: ReportItem;
  className?: string;
  onClick?: () => void;
  menuOptions?: MuiMenuOption[];
}
