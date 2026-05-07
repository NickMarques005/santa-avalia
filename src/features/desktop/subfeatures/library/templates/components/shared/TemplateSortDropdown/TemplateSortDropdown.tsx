import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { TemplateSortDropdownProps } from "./types";
import {
  templateSortDropdownOptions,
  TemplateSortType,
} from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";

const TemplateSortDropdown = ({
  selected,
  onChange,
}: TemplateSortDropdownProps) => {
  return (
    <SelectDropdown<TemplateSortType>
      labelText="Ordenar por"
      options={templateSortDropdownOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Ordenar"
    />
  );
};

export default TemplateSortDropdown;
