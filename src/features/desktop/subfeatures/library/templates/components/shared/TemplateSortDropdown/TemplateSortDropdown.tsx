import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { TemplateSortDropdownProps } from "./types";
import { LegacyTemplateSortType } from "@/features/templates/types/template-mock-sort.types";
import { legacyTemplateSortOptions } from "@/features/templates/constants/legacyTemplateSort.options";

const TemplateSortDropdown = ({
  selected,
  onChange,
}: TemplateSortDropdownProps) => {
  return (
    <SelectDropdown<LegacyTemplateSortType>
      labelText="Ordenar por"
      options={legacyTemplateSortOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Ordenar"
    />
  );
};

export default TemplateSortDropdown;
