import { SorterOption } from "@/types/components/sorter";

export interface SorterDropdownProps<T = string> {
    options: SorterOption<T>[];
    selected: T;
    onChange: (value: T) => void;
    placeholder?: string;
}