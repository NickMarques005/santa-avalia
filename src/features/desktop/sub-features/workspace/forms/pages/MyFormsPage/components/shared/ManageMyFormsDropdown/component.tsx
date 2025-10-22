import { manageMyFormsDropdownOptions, ManageMyFormsOption } from "@/shared/constants/options/dropdown/form/manageMyFormsDropdown.options";
import { useManageMyFormsDropdown } from "../../../../GeneralFormsPage/hooks/useManageFormsDropdown";
import ActionDropdown from "@/shared/components/dropdown/ActionDropdown/component";

interface ManageMyFormsDropdownProps {
    onExport?: () => void;
    onImport?: () => void;
    onViewImports?: () => void;
    onDelete?: () => void;
}

const ManageMyFormsDropdown = (props: ManageMyFormsDropdownProps) => {
    const { handleSelect } = useManageMyFormsDropdown(props);

    return (
        <ActionDropdown<ManageMyFormsOption>
            label="Gerenciar"
            icon="TbSettings2"
            actions={manageMyFormsDropdownOptions}
            onSelect={handleSelect}
        />
    );
};

export default ManageMyFormsDropdown;