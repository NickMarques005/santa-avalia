import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { ManageFormTemplatesOption } from "@/features/templates/constants/manageFormTemplatesDropdown.options";

export interface FormTemplateGridProps {
  formTemplates: EditFormTemplateItem[];
  onMenuAction: (
    value: ManageFormTemplatesOption,
    item: EditFormTemplateItem,
  ) => void;
}
