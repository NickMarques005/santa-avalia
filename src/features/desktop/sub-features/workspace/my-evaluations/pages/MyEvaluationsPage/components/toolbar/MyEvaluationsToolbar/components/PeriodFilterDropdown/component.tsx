import React from "react";
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import { evaluationPeriodOptions } from "@/shared/constants/options/filter/evaluation/EvaluationPeriodFilter.options";
import { PeriodFilterDropdownProps } from "./types";

const PeriodFilterDropdown: React.FC<PeriodFilterDropdownProps> = ({
  selectedPeriod,
  onChange
}) => {
  return (
    <SelectDropdown
      options={evaluationPeriodOptions}
      selected={selectedPeriod}
      onChange={onChange}
      placeholder="Filtrar período"
      iconName="FaRegClock"
      title="Filtrar por período"
      titleIconName="FaRegClock"
      showHeader
      toggleDropdownStyle={{ height: "100%" }}
    />
  );
};

export default PeriodFilterDropdown;