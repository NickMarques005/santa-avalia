import { pendingEventFilterOptions } from "@/constants/options/filter/desktop/PendingEventFilterOptions";
import FilterGroup from "@/shared-components/filter/PillFilterGroup";
import { FilterOption } from "@/types/components/FilterTypes";
import { useState } from "react";

const PendingEventFilters = () => {
    const [selected, setSelected] = useState<FilterOption["value"]>("all");

    return (
        <FilterGroup
            options={pendingEventFilterOptions}
            selected={selected}
            onChange={setSelected}
        />
    );
};

export default PendingEventFilters;
