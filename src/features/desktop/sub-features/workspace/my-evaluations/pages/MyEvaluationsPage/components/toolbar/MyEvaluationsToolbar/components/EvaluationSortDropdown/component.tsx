
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import { evaluationSorterDropdownOptions } from "@/shared/constants/options/dropdown/evaluation/myEvaluationSorterDropdown.options";
import { EvaluationSortDropdownProps } from "./types";
import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";

const EvaluationSortDropdown = ({ selected, onChange }: EvaluationSortDropdownProps) => {
  const selectedOption = evaluationSorterDropdownOptions.find(opt => opt.value === selected);

  return (
    <SelectDropdown<GlobalSorterValue>
      options={evaluationSorterDropdownOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Ordenar por..."
      iconName="FaSort"
      selectedIconName={selectedOption?.iconName}
      toggleDropdownStyle={{ height: "100%"}}
      showHeader
      title="Ordenar por"
      titleIconName="FaSort"
    />
  );
};

export default EvaluationSortDropdown;