export interface BaseCheckboxProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    isAdmin?: boolean;
    disabled?: boolean;
    variant?: "default" | "light";
}