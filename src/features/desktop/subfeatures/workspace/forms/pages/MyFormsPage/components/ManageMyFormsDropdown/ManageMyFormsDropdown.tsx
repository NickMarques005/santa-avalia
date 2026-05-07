import {
  manageMyFormsDropdownOptions,
  ManageMyFormsOption,
} from "@/shared/constants/options/dropdown/form/manageMyFormsDropdown.options";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown/ActionDropdown";
import { ManageMyFormsDropdownProps } from "./types";
import { useManageMyFormsDropdown } from "../../../../hooks/useManageFormsDropdown";
import { TbSettings2 } from "react-icons/tb";

const ManageMyFormsDropdown = (props: ManageMyFormsDropdownProps) => {
  const { handleSelect } = useManageMyFormsDropdown(props);
  return (
    <ActionDropdown<ManageMyFormsOption>
      label="Gerenciar"
      icon={TbSettings2}
      actions={manageMyFormsDropdownOptions}
      onSelect={handleSelect}
    />
  );
};

export default ManageMyFormsDropdown;
