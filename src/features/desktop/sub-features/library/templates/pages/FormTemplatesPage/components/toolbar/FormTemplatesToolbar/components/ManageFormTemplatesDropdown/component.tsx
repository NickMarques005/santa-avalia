import ActionDropdown from "@/shared/components/dropdown/ActionDropdown/component";
import { manageFormTemplatesDropdownOptions, ManageFormTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";
import { ManageFormTemplatesDropdownProps } from "./types";

const ManageFormTemplatesDropdown = ({ onManageAction }: ManageFormTemplatesDropdownProps) => {

    return (
        <ActionDropdown<ManageFormTemplatesOption>
            label="Gerenciar"
            icon="TbSettings2"
            actions={manageFormTemplatesDropdownOptions}
            onSelect={onManageAction}
            dropdownMaxWidth={260}
        />
    );
};

export default ManageFormTemplatesDropdown;