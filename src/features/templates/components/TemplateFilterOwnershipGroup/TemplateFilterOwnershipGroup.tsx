import React from "react";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import { TemplateFilterOwnershipGroupProps } from "./types";

const TemplateFilterOwnershipGroup: React.FC<
  TemplateFilterOwnershipGroupProps
> = ({ options, selected, onChange, className }) => {
  return (
    <PillFilterGroup<TemplateOwnershipFilter>
      options={options}
      selected={selected}
      onChange={onChange}
      variant="outlined"
      size="sm"
      showCount
      hasSlider={false}
      className={className}
    />
  );
};

export default TemplateFilterOwnershipGroup;
