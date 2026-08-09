import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { ManageTemplatesOption } from "@/features/templates/constants/manageTemplatesDropdown.options";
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
