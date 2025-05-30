// MyEventSorter.tsx

import { myEventSorterOptions } from "@/constants/options/sorter/desktop/MyEventSorterOptions";
import SorterDropdown from "@/shared-components/sorter/SorterDropdown/index";
import { SorterControls } from "@/types/pages/desktop/MyEventsControlsTypes";

const MyEventsSorter = ({
    selected,
    onChange
}: SorterControls) => {
    return (
        <SorterDropdown
            options={myEventSorterOptions}
            selected={selected}
            onChange={onChange}
        />
    );
};

export default MyEventsSorter;
