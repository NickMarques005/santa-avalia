import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import {
  EvaluationStatusDropdownProps,
} from "./types";
import { EvaluationStatusDropdownOption, evaluationStatusDropdownOptions } from "@/shared/constants/options/dropdown/evaluation/evaluationStatusDropdown.options";
import { LuClipboardCheck } from "react-icons/lu";

const EvaluationStatusDropdown = ({
  selected,
  onChange,
}: EvaluationStatusDropdownProps) => {
  return (
    <SelectDropdown<EvaluationStatusDropdownOption>
      options={evaluationStatusDropdownOptions}
      selected={selected}
      onChange={onChange}
      placeholder="Selecionar status"
      toggleDropdownStyle={{
        height: "100%",
      }}
      showHeader
      title="Status da avaliação"
      titleIcon={LuClipboardCheck}
    />
  );
};

export default EvaluationStatusDropdown;
