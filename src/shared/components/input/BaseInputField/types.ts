export interface BaseInputFieldProps {
    id?: string;
    type?: string;
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    iconLeftName?: string;
    onIconLeftPress?: () => void;
    iconRightName?: string;
    onIconRightPress?: () => void;
    iconSize?: number;
    iconColor?: string;
    disabled?: boolean;
    variant?: "custom-generic-input-rounded";
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
}
