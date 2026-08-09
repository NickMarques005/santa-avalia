import React from "react";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import { EvaluationStatusFilterProps } from "./types";

const EvaluationStatusFilter: React.FC<EvaluationStatusFilterProps> = ({
  options,
  selected,
  onSelect,
}) => {
  return (
    <PillFilterGroup
      options={options}
      selected={selected}
      onChange={onSelect}
      variant="category"
      showIcons={true}
      iconSize={16}
      showCount={true}
    />
  );
};

export default EvaluationStatusFilter;
