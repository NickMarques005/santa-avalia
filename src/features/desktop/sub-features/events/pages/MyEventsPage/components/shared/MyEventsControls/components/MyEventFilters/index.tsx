// MyEventFilters.tsx

import { myEventFilterOptions } from "@/shared/constants/options/filter/desktop/MyEventFilter.options";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";

import { FilterControls } from "@shared/types/pages/desktop/myEventControls";

const MyEventsFilters = ({
    selected,
    onChange
}: FilterControls) => {
    return (
        <PillFilterGroup
            options={myEventFilterOptions}
            selected={selected}
            onChange={onChange}
        />
    );
};

export default MyEventsFilters;
