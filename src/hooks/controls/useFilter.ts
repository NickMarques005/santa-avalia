import { useState } from "react";
import { FilterOption } from "@/types/components/FilterTypes";

export const useFilter = (initialValue: FilterOption["value"] = "all") => {
    const [selected, setSelected] = useState<FilterOption["value"]>(initialValue);

    const onChange = (newValue: FilterOption["value"]) => {
        setSelected(newValue);
    };

    return {
        selected,
        onChange
    };
};
