import { ComboBoxOption } from "@/shared/types/components/dropdown.types";

export interface ComboBoxProps {
    options: ComboBoxOption[];
    placeholder?: string;
    onSearch?: (term: string) => void;
    initialSelected?: string[];
    allowMultiple?: boolean;
    dropdownMaxHeight?: number;
    onChange?: (selected: string[]) => void;
    style?: React.CSSProperties;
}