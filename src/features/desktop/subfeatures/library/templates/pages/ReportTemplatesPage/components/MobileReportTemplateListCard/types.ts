import { ReportTemplateItem } from "@/features/templates/types/template-report.types";

export interface MobileReportTemplateListCardProps {
  reportTemplate: ReportTemplateItem;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}