import { ReportItem } from "@/features/reports/types/report.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface ReportsGridProps {
  reports: ReportItem[];
  isLoading?: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onOpenReport?: (report: ReportItem) => void;
  getMenuOptions?: (report: ReportItem) => ActionDropdownOption[];
  onDownload?: (report: ReportItem) => void;
  onShare?: (report: ReportItem) => void;
  isMobile?: boolean;
}
