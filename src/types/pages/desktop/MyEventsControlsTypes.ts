import { FilterOption } from "@/types/components/FilterTypes";
import { SorterOption } from "@/types/components/SorterTypes";

export interface FilterControls {
    selected: string;
    onChange: (newValue: FilterOption["value"]) => void;
}

export interface SorterControls {
    selected: SorterOption["value"];
    onChange: (newValue: SorterOption["value"]) => void;
}

export interface ViewToggleControls {
    selected: string;
    onChange: (value: string) => void;
}

export interface MyEventsControlsProps {
    filterControls: FilterControls;
    sorterControls: SorterControls;
    viewToggleControls: ViewToggleControls;
}