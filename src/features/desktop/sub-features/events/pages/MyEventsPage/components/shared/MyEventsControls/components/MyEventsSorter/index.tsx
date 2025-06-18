// MyEventSorter.tsx

import { myEventSorterOptions } from "@/shared/constants/options/sorter/desktop/MyEventSorter.options";
import SorterDropdown from "@/shared/components/sorter/SorterDropdown";
import { SorterControls } from "@shared/types/pages/desktop/myEventControls";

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
