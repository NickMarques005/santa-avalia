import { ReportTemplate } from "@/shared/types/features/report/report.types";

export interface MobileReportTemplateListCardProps {
  reportTemplate: ReportTemplate;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}