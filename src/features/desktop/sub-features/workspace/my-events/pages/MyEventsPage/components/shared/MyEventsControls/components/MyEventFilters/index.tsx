import { myEventFilterOptions } from "@/shared/constants/options/filter/event/MyEventFilter.options";

import { FilterControls } from "@/features/desktop/sub-features/workspace/my-events/pages/MyEventsPage/types/myEventControls.types";
import UnderlineFilterGroup from "@/shared/components/filter/UnderlineFilterGroup";

const MyEventsFilters = ({
    selected,
    onChange
}: FilterControls) => {
    return (
        <UnderlineFilterGroup
            options={myEventFilterOptions}
            selected={selected}
            onChange={onChange}
        />
    );
};

export default MyEventsFilters;
