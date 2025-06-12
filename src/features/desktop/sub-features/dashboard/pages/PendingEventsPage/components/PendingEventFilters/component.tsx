import { useState } from "react";
import { pendingEventFilterOptions } from "@/shared/constants/options/filter/desktop/PendingEventFilter.options";
import { PillFilterGroup } from "@/shared/components/filter/PillFilterGroup";
import { FilterOption } from "@/types/components/filter";
import { PendingEventFiltersProps } from "./types";
import * as Styled from "./component.styled";

const PendingEventFilters = ({
  defaultValue = "all",
  onChange,
}: PendingEventFiltersProps) => {
  const [selected, setSelected] = useState<FilterOption["value"]>(defaultValue);

  const handleChange = (value: FilterOption["value"]) => {
    setSelected(value);
    onChange?.(value);
  };

  return (
    <Styled.FiltersContainer>
      <PillFilterGroup
        options={pendingEventFilterOptions}
        selected={selected}
        onChange={handleChange}
      />
    </Styled.FiltersContainer>
  );
};

export default PendingEventFilters;
