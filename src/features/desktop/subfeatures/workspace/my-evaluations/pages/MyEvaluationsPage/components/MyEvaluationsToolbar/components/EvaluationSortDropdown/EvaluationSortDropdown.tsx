import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { evaluationSorterDropdownOptions } from "@/shared/constants/options/dropdown/evaluation/myEvaluationSorterDropdown.options";
import { EvaluationSortDropdownProps } from "./types";
import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { LuChevronsUpDown } from "react-icons/lu";

const EvaluationSortDropdown = ({
  selected,
  onChange,
}: EvaluationSortDropdownProps) => {
  const selectedOption = evaluationSorterDropdownOptions.find(
    (opt) => opt.value === selected,
  );
  return (
    <SelectDropdown<GlobalSorterValue>
      options={evaluationSorterDropdownOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Ordenar por..."
      selectedIcon={selectedOption?.icon}
      toggleDropdownStyle={{
        height: "100%",
      }}
      showHeader
      title="Ordenar por"
      titleIcon={LuChevronsUpDown}
    />
  );
};

export default EvaluationSortDropdown;
