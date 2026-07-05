import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown/ActionDropdown";
import {
  manageFormTemplatesDropdownOptions,
  ManageFormTemplatesOption,
} from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";
import { ManageFormTemplatesDropdownProps } from "./types";
import { TbSettings2 } from "react-icons/tb";

const ManageFormTemplatesDropdown = ({
  onManageAction,
}: ManageFormTemplatesDropdownProps) => {
  return (
    <ActionDropdown<ManageFormTemplatesOption>
      label="Gerenciar"
      icon={TbSettings2}
      actions={manageFormTemplatesDropdownOptions}
      onSelect={onManageAction}
      dropdownMaxWidth={260}
    />
  );
};
export default ManageFormTemplatesDropdown;
