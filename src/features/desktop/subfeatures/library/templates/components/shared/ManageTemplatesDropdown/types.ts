import { ManageTemplatesOption } from "@/features/templates/constants/manageTemplatesDropdown.options";

export interface ManageTemplatesDropdownProps {
  onManageAction: (value: ManageTemplatesOption) => void;
  label?: string;
};
