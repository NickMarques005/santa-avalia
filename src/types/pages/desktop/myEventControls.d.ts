import { FilterOption } from "@/types/components/filter";
import { SorterOption } from "@/types/components/sorter";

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