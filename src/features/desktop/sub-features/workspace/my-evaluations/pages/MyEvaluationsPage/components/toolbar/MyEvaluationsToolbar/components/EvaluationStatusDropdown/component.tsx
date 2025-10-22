import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import { EvaluationStatusDropdownOption, EvaluationStatusDropdownProps } from "./types";
import { evaluationStatusDropdownOptions } from "@/shared/constants/options/dropdown/evaluation/evaluationStatusDropdown.options";

const EvaluationStatusDropdown = ({ selected, onChange }: EvaluationStatusDropdownProps) => {
  return (
    <SelectDropdown<EvaluationStatusDropdownOption>
      iconName="FaClipboardCheck"
      options={evaluationStatusDropdownOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Selecionar status"
      toggleDropdownStyle={{ height: "100%" }}
      showHeader
      title="Status da avaliação"
      titleIconName="FaClipboardCheck"
    />
  );
};

export default EvaluationStatusDropdown;