export interface BaseButtonProps {
    style?: React.CSSProperties;
    onClick?: () => void;
    textLabel: string;
    type?: "submit" | "reset" | "button";
    disabled?: boolean;
    loading?: boolean;
}