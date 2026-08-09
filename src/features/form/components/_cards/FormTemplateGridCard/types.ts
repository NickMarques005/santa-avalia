import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";

export interface FormTemplateGridCardProps {
  formTemplate: EditFormTemplateItem;
  className?: string;
  onOpen?: (template: EditFormTemplateItem) => void;
  actions?: ActionDropdownOption[];
  onSelectAction?: (value: string) => void;
}
