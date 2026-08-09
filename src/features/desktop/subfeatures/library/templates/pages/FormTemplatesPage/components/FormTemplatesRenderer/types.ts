import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { ManageFormTemplatesOption } from "@/features/templates/constants/manageFormTemplatesDropdown.options";

export interface FormTemplatesRendererProps {
  formTemplates: EditFormTemplateItem[];
  isTabletDown: boolean;
  onMenuAction: (
    value: ManageFormTemplatesOption,
    item: EditFormTemplateItem,
  ) => void;
}
