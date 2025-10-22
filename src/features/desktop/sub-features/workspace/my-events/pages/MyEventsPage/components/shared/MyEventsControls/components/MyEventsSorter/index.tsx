import { myEventSorterDropdownOptions } from "@/shared/constants/options/dropdown/event/myEventSorterDropdown.options";
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import { SorterControls } from "@/shared/types/controls/control.types";

const MyEventsSorter = ({
    selected,
    onChange
}: SorterControls) => {
    return (
        <SelectDropdown
            options={myEventSorterDropdownOptions}
            selected={selected}
            onChange={onChange}
            iconName={"FaSort"}
            toggleDropdownStyle={{
                height: "100%",
                padding: "0 0.5rem"
            }}
        />
    );
};

export default MyEventsSorter;
