import { useState } from "react";
import { ToggleOption } from "@/shared/types/components/toggle.types";

export const useViewToggle = (initialValue: ToggleOption["value"] = "grid") => {
    const [selected, setSelected] = useState<ToggleOption["value"]>(initialValue);

    const onChange = (newValue: ToggleOption["value"]) => {
        setSelected(newValue);
    };

    return {
        selected,
        onChange
    };
};
