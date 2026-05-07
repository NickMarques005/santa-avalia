import { myEventSorterDropdownOptions } from "@/shared/constants/options/dropdown/event/myEventSorterDropdown.options";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { SorterControls } from "@/shared/types/controls/control.types";
import { MdSort } from "react-icons/md";

const MyEventsSorter = ({ selected, onChange }: SorterControls) => {
  return (
    <SelectDropdown
      options={myEventSorterDropdownOptions}
      selected={selected}
      onChange={onChange}
      icon={MdSort}
      toggleDropdownStyle={{
        height: "100%",
        padding: "0 0.5rem",
      }}
    />
  );
};

export default MyEventsSorter;
