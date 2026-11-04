import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { ReportTemplate } from "@/features/templates/types/template-report.types";

export interface ReportTemplateCardProps {
  template: ReportTemplate;
  className?: string;
  onOpen?: (template: ReportTemplate) => void;
  actions?: ActionDropdownOption[];
  onSelectAction?: (value: string) => void;
}
