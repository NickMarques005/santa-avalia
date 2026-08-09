import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { ManageTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageTemplatesDropdown.options";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface MobileFormTemplateListCardProps {
  formTemplate: EditFormTemplateItem;
  className?: string;
  onMenuAction: (
    value: ManageTemplatesOption,
    item: EditFormTemplateItem,
  ) => void;
  actions: ActionDropdownOption[];
}
