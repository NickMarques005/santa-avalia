// MyEventSorter.tsx

import { myEventSorterOptions } from "@/constants/sorter/desktop/MyEventSorterOptions";
import SorterDropdown from "@/shared-components/sorter/SorterDropdown/index";
import { SortControls } from "@/types/pages/desktop/MyEventsControlsTypes";

const MyEventsSorter = ({
    selected,
    onChange
}: SortControls) => {
    return (
        <SorterDropdown
            options={myEventSorterOptions}
            selected={selected}
            onChange={onChange}
        />
    );
};

export default MyEventsSorter;
