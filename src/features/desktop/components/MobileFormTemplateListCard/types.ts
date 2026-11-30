import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { ManageFormTemplatesOption } from "@/features/templates/constants/manageFormTemplatesDropdown.options";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface MobileFormTemplateListCardProps {
  formTemplate: EditFormTemplateItem;
  className?: string;
  onMenuAction: (
    value: ManageFormTemplatesOption,
    item: EditFormTemplateItem,
  ) => void;
  actions: ActionDropdownOption[];
}
