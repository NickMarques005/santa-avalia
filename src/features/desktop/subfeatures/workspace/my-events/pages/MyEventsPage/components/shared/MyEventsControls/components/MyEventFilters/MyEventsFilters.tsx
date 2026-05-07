import { myEventFilterOptions } from "@/shared/constants/options/filter/event/MyEventFilter.options";
import UnderlineFilterGroup from "@/shared/components/filter/UnderlineFilterGroup";
import { FilterControls } from "@/shared/types/components/filter.types";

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
