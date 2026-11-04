import type { ReportTemplatePrefill } from "@/features/templates/hooks/useReportTemplateForm";
import type { ReportTemplate } from "@/features/templates/types/template-report.types";

export interface ReportTemplateFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  // Presente = edição; ausente = criação.
  template?: ReportTemplate | null;
  // Só na criação: configuração inicial (ex.: a do relatório/painel de onde o usuário salvou).
  prefill?: ReportTemplatePrefill | null;
  onSaved?: (template: ReportTemplate) => void;
}
