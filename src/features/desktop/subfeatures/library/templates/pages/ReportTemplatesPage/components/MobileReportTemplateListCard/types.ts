import { ReportTemplate } from "@/features/reports/types/report.types";

export interface MobileReportTemplateListCardProps {
  reportTemplate: ReportTemplate;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}