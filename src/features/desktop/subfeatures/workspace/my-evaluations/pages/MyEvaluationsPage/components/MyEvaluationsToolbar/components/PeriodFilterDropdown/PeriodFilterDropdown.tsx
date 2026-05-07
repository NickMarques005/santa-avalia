import React from "react";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { evaluationPeriodOptions } from "@/shared/constants/options/filter/evaluation/EvaluationPeriodFilter.options";
import { PeriodFilterDropdownProps } from "./types";
import { LuClock } from "react-icons/lu";

const PeriodFilterDropdown: React.FC<PeriodFilterDropdownProps> = ({
  selectedPeriod,
  onChange,
}) => {
  return (
    <SelectDropdown
      options={evaluationPeriodOptions}
      selected={selectedPeriod}
      onChange={onChange}
      placeholder="Filtrar período"
      title="Filtrar por período"
      titleIcon={LuClock}
      showHeader
      toggleDropdownStyle={{
        height: "100%",
      }}
    />
  );
};

export default PeriodFilterDropdown;
