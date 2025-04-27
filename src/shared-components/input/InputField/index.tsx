import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import "./styles.css";

export interface InputFieldProps {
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
    inputVariant?: string;
    disabled?: boolean;
    variant?: "custom-generic-input-rounded";
    onBlur?: React.FocusEventHandler<HTMLInputElement> | undefined;
}

const InputField = ({
    id,
    type = "text",
    placeholder,
    value,
    onChange,
    iconLeftName,
    iconRightName,
    iconSize = 20,
    iconColor = "#444",
    disabled = false,
    variant,
    onIconLeftPress,
    onIconRightPress,
    onBlur
}: InputFieldProps) => {
    return (
        <div className={`input-field-container ${variant && variant} ${disabled && "custom-disabled"}`}>
            {iconLeftName && (
                <div
                    className={`input-icon--container-left ${onIconLeftPress && "input-icon-pressable"}`}
                    onClick={onIconLeftPress}>
                    <BaseIcon
                        name={iconLeftName}
                        size={iconSize}
                        color={iconColor} />
                    <div className="input-divider" />
                </div>
            )}
            <div className={"input-field--input-core-container"}>
                <input
                    id={id}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className={"input-core"}
                    onBlur={onBlur}
                    disabled={disabled}
                />
            </div>
            {iconRightName && (
                <div
                    className={`input-icon--container-right ${onIconRightPress && "input-icon-pressable"}`}
                    onClick={onIconRightPress}>
                    <BaseIcon
                        name={iconRightName}
                        size={iconSize}
                        color={iconColor} />
                </div>
            )}
        </div>
    );
};

export default InputField;