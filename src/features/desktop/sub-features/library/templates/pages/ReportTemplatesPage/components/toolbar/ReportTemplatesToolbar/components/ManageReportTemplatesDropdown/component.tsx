import ActionDropdown from "@/shared/components/dropdown/ActionDropdown/component";
import {
  manageReportTemplatesDropdownOptions,
  ManageReportTemplatesOption
} from "@/shared/constants/options/dropdown/templates/manageReportTemplatesDropdown.options";
import { ManageReportTemplatesDropdownProps } from "./types";

const ManageReportTemplatesDropdown = ({ onManageAction }: ManageReportTemplatesDropdownProps) => {
  return (
    <ActionDropdown<ManageReportTemplatesOption>
      label="Gerenciar"
      icon="TbSettings2"
      actions={manageReportTemplatesDropdownOptions}
      onSelect={onManageAction}
      dropdownMaxWidth={280}
    />
  );
};

export default ManageReportTemplatesDropdown;
