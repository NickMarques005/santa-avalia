import { FormTemplate } from "@/shared/types/features/form/form.types";

export interface FormTemplateGridCardProps {
  formTemplate: FormTemplate;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}