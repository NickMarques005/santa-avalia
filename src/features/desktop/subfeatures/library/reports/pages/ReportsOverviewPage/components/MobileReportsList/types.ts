import { ReportItem } from "@/features/reports/types/report.types";
import type { MuiMenuOption } from "@/shared/mui/components/menu/MuiMenuDropdown/types";

export interface MobileReportsListProps {
  reports: ReportItem[];
  isLoading?: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onOpenReport?: (report: ReportItem) => void;
  getMenuOptions?: (report: ReportItem) => MuiMenuOption[];
}
