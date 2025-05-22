import { useState } from "react";
import { SorterOption } from "@/types/components/SorterTypes";
import SorterDropdown from "@/shared-components/sorter/SorterDropdown";
import { myEventSorterOptions } from "@/constants/sorter/desktop/MyEventSorterOptions";

const MyEventsSorter = () => {
    const [selectedSort, setSelectedSort] = useState<SorterOption["value"]>("recent");

    const handleSortChange = (newValue: SorterOption["value"]) => {
        setSelectedSort(newValue);
    };

    return (
        <SorterDropdown
            options={myEventSorterOptions}
            selected={selectedSort}
            onChange={handleSortChange}
        />
    );
};

export default MyEventsSorter;
