import { useState } from "react";
import { pendingEventFilterOptions } from "@/shared/constants/options/filter/event/PendingEventFilter.options";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import { FilterOption } from "@/shared/types/components/filter.types";
import { PendingEventFiltersProps } from "./types";
import styles from "./PendingEventFilters.module.scss";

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
    <div className={styles.filtersContainer}>
      <PillFilterGroup
        options={pendingEventFilterOptions}
        selected={selected}
        onChange={handleChange}
      />
    </div>
  );
};

export default PendingEventFilters;
