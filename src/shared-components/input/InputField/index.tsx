import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import "./styles.css";

interface InputFieldProps {
    id: string;
    type?: string;
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    iconLeftName?: string;
    iconRightName?: string;
    iconSize?: number;
    iconColor?: string;
    inputVariant?: string;
    disabled?: boolean;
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
    disabled = false
}: InputFieldProps) => {
    return (
        <div className={`input-field-container ${disabled && "custom-disabled"}`}>
            {iconLeftName && (
                <div className="input-icon--container-left">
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
                />
            </div>
            {iconRightName && (
                <div className="input-icon--container-right">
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