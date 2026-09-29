import { FormTemplate } from "@/features/templates/types/template-form.types";

export interface SingleFormTemplateExportFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  template: FormTemplate | null;
}
