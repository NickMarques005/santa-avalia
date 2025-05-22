import { useState } from "react";
import { SorterOption } from "@/types/components/SorterTypes";

export const useSorter = (initialValue: SorterOption["value"] = "recent") => {
    const [selected, setSelected] = useState<SorterOption["value"]>(initialValue);

    const onChange = (newValue: SorterOption["value"]) => {
        setSelected(newValue);
    };

    return {
        selected,
        onChange
    };
};
