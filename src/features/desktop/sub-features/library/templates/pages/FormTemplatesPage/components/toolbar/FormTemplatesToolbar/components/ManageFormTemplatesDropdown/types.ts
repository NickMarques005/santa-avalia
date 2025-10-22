import { ManageFormTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";

export interface ManageFormTemplatesDropdownProps {
    onManageAction: (action: ManageFormTemplatesOption) => void
}