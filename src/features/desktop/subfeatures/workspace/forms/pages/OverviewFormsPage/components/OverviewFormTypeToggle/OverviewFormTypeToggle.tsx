import React from "react";
import { formTypeFilterOptions, FormTypeFilterValue } from "@/features/form/constants/formOverview.constants";
import { FilterCardOption } from "@/shared/types/components/filter.types";
import FilterCardToggleGroup from "@/shared/components/filter/FilterCardToggleGroup";
import images from "@/shared/utils/ui/images/images";

interface OverviewFormTypeToggleProps {
  selected: FormTypeFilterValue;
  onChange: (value: FormTypeFilterValue) => void;
  counts: Record<FormTypeFilterValue, number>;
}

const illustrationByValue: Partial<Record<FormTypeFilterValue, string>> = {
  all: images.forms_images.forms_page_all_card_illustration,
  single: images.forms_images.forms_page_individual_card_illustration,
  event: images.forms_images.forms_page_project_card_illustration,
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
    illustration: illustrationByValue[opt.value],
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