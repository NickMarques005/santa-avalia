import { myEventFilterOptions } from "@/constants/filter/desktop/MyEventFilterOptions";
import FilterGroup from "@/shared-components/filter/PillFilterGroup";
import { FilterOption } from "@/types/components/FilterTypes";
import { useState } from "react";

const MyEventsFilters = () => {
    const [selected, setSelected] = useState<FilterOption["value"]>("all");

    return (
        <FilterGroup
            options={myEventFilterOptions}
            selected={selected}
            onChange={setSelected}
        />
    );
};

export default MyEventsFilters;