// MyEventFilters.tsx

import { myEventFilterOptions } from "@/constants/options/filter/desktop/MyEventFilterOptions";
import PillFilterGroup from "@/shared-components/filter/PillFilterGroup/index";
import { FilterControls } from "@/types/pages/desktop/myEventControls";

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
