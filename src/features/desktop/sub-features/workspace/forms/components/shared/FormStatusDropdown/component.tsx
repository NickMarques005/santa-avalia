import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import { FormStatusDropdownProps } from "./types";
import { formStatusDropdownOptions } from "@/shared/constants/options/dropdown/form/formStatusDropdown.options";
import { FormStatus } from "@/shared/types/features/form/form.types";

const FormStatusDropdown = ({ selected, onChange }: FormStatusDropdownProps) => {

  return (
    <SelectDropdown<FormStatus>
      labelText="Status"
      iconName={"FaListCheck"}
      options={formStatusDropdownOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Selecionar status"
    />
  );
};

export default FormStatusDropdown;