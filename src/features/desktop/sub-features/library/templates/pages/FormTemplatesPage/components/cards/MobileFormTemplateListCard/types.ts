import { FormTemplate } from "@/shared/types/features/form/form.types";

export interface MobileFormTemplateListCardProps {
  formTemplate: FormTemplate;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}