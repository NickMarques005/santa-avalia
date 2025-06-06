import { pendingEventFilterOptions } from "@/constants/options/filter/desktop/PendingEventFilter.options";
import { PillFilterGroup } from "@/shared-components/filter/PillFilterGroup";

import { FilterOption } from "@/types/components/filter";
import { useState } from "react";

const PendingEventFilters = () => {
    const [selected, setSelected] = useState<FilterOption["value"]>("all");

    return (
        <PillFilterGroup
            options={pendingEventFilterOptions}
            selected={selected}
            onChange={setSelected}
        />
    );
};

export default PendingEventFilters;
