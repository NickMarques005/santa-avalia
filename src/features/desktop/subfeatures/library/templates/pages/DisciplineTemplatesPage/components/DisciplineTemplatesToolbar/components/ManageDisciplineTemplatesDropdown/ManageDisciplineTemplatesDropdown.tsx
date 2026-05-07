import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown/ActionDropdown";
import {
  manageDisciplineTemplatesDropdownOptions,
  ManageDisciplineTemplatesOption,
} from "@/shared/constants/options/dropdown/templates/manageDisciplineTemplatesDropdown.options";
import { ManageDisciplineTemplatesDropdownProps } from "./types";
import { TbSettings2 } from "react-icons/tb";

const ManageDisciplineTemplatesDropdown = ({
  onManageAction,
}: ManageDisciplineTemplatesDropdownProps) => {
  return (
    <ActionDropdown<ManageDisciplineTemplatesOption>
      label="Gerenciar"
      icon={TbSettings2}
      actions={manageDisciplineTemplatesDropdownOptions}
      onSelect={onManageAction}
      dropdownMaxWidth={260}
    />
  );
};

export default ManageDisciplineTemplatesDropdown;
