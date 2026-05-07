import { ManageTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageTemplatesDropdown.options";

export interface ManageTemplatesDropdownProps {
  onManageAction: (value: ManageTemplatesOption) => void;
  label?: string;
};
