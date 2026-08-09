import { ReportTemplate } from "@/features/reports/types/report.types";

export interface ReportTemplateGridCardProps {
  reportTemplate: ReportTemplate;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}