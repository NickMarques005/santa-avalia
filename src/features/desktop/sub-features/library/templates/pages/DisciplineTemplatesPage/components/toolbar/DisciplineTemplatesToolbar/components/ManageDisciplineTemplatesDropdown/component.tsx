import ActionDropdown from "@/shared/components/dropdown/ActionDropdown/component";
import {
  manageDisciplineTemplatesDropdownOptions,
  ManageDisciplineTemplatesOption
} from "@/shared/constants/options/dropdown/templates/manageDisciplineTemplatesDropdown.options";
import { ManageDisciplineTemplatesDropdownProps } from "./types";

const ManageDisciplineTemplatesDropdown = ({ onManageAction }: ManageDisciplineTemplatesDropdownProps) => {
  return (
    <ActionDropdown<ManageDisciplineTemplatesOption>
      label="Gerenciar"
      icon="TbSettings2"
      actions={manageDisciplineTemplatesDropdownOptions}
      onSelect={onManageAction}
      dropdownMaxWidth={260}
    />
  );
};

export default ManageDisciplineTemplatesDropdown;