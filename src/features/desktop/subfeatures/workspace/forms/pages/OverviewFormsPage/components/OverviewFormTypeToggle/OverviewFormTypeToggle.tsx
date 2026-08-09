import React from "react";
import { formTypeFilterOptions, FormTypeFilterValue } from "@/features/form/constants/formOverview.constants";
import FormIndividualIcon from "./FormIndividualIcon";
import FormEventIcon from "./FormEventIcon";
import { FilterCardOption } from "@/shared/types/components/filter.types";
import FilterCardToggleGroup from "@/shared/components/filter/FilterCardToggleGroup";

interface OverviewFormTypeToggleProps {
  selected: FormTypeFilterValue;
  onChange: (value: FormTypeFilterValue) => void;
  counts: Record<FormTypeFilterValue, number>;
}

const iconByValue: Partial<Record<FormTypeFilterValue, React.FC<{ active?: boolean }>>> = {
  single: FormIndividualIcon,
  event: FormEventIcon,
};

const OverviewFormTypeToggle: React.FC<OverviewFormTypeToggleProps> = ({
  selected,
  onChange,
  counts,
}) => {
  const options: FilterCardOption<FormTypeFilterValue>[] = formTypeFilterOptions.map((opt) => ({
    value: opt.value,
    label: opt.label,
    color: "#e75656",
    icon: iconByValue[opt.value],
  }));

  return (
    <FilterCardToggleGroup<FormTypeFilterValue>
      options={options}
      selected={selected}
      onChange={onChange}
      counts={counts}
    />
  );
};

export default OverviewFormTypeToggle;