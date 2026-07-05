import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown/ActionDropdown";
import {
  manageReportTemplatesDropdownOptions,
  ManageReportTemplatesOption,
} from "@/shared/constants/options/dropdown/templates/manageReportTemplatesDropdown.options";
import { ManageReportTemplatesDropdownProps } from "./types";
import { TbSettings2 } from "react-icons/tb";

const ManageReportTemplatesDropdown = ({
  onManageAction,
}: ManageReportTemplatesDropdownProps) => {
  return (
    <ActionDropdown<ManageReportTemplatesOption>
      label="Gerenciar"
      icon={TbSettings2}
      actions={manageReportTemplatesDropdownOptions}
      onSelect={onManageAction}
      dropdownMaxWidth={280}
    />
  );
};

export default ManageReportTemplatesDropdown;
