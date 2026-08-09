import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { ManageFormTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";

export interface FormTemplatesRendererProps {
  formTemplates: EditFormTemplateItem[];
  isTabletDown: boolean;
  onMenuAction: (
    value: ManageFormTemplatesOption,
    item: EditFormTemplateItem,
  ) => void;
}
