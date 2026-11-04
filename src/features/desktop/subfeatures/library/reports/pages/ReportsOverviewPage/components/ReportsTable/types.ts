import type { ReportItem } from "@/features/reports/types/report.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface ReportsTableProps {
  reports: ReportItem[];
  total: number;
  pageSize: number;
  isLoading?: boolean;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  onOpenReport?: (report: ReportItem) => void;
  isMobile?: boolean;
  getMenuOptions?: (report: ReportItem) => ActionDropdownOption[];
}
