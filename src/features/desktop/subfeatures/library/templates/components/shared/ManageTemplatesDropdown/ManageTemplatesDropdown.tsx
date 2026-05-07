import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  manageTemplatesDropdownOptions,
  ManageTemplatesOption,
} from "@/shared/constants/options/dropdown/templates/manageTemplatesDropdown.options";
import React from "react";
import { ManageTemplatesDropdownProps } from "./types";
import { TbSettings2 } from "react-icons/tb";

const ManageTemplatesDropdown: React.FC<ManageTemplatesDropdownProps> = ({
  onManageAction,
  label = "Gerenciar",
}) => {
  return (
    <ActionDropdown<ManageTemplatesOption>
      label={label}
      icon={TbSettings2}
      actions={manageTemplatesDropdownOptions}
      onSelect={(v) => onManageAction(v)}
      dropdownMaxWidth={260}
    />
  );
};

export default ManageTemplatesDropdown;
