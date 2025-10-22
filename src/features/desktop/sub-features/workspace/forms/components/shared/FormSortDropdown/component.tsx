import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import { FormSortDropdownProps, FormSortType } from "./types";
import { formSortDropdownOptions } from "@/shared/constants/options/dropdown/form/formSortDropdown.options";

const FormSortDropdown = ({ selected, onChange }: FormSortDropdownProps) => {

  return (
    <SelectDropdown<FormSortType>
      labelText="Ordenar por"
      iconName={"FaSort"}
      options={formSortDropdownOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Selecionar ordem"
    />
  );
};

export default FormSortDropdown;