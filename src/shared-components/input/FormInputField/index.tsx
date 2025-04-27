
import InputField, { InputFieldProps } from "../InputField";
import "./styles.css";

interface FormInputFieldProps extends InputFieldProps {
    errorMessage?: string;
}

const FormInputField = ({
    id,
    type = "text",
    placeholder,
    value,
    onChange,
    errorMessage,
    iconLeftName,
    iconRightName,
    iconSize,
    iconColor,
    disabled,
    variant,
    onIconLeftPress,
    onIconRightPress,
    onBlur
}: FormInputFieldProps) => {
    return (
        <div className="form-input-field-container">
            <InputField
                id={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                iconLeftName={iconLeftName}
                iconRightName={iconRightName}
                iconSize={iconSize}
                iconColor={iconColor}
                disabled={disabled}
                variant={variant}
                onIconLeftPress={onIconLeftPress}
                onIconRightPress={onIconRightPress}
                onBlur={onBlur}
            />
            {errorMessage && (
                <div className="form-input-field-error">
                    {errorMessage}
                </div>
            )}
        </div>
    );
};

export default FormInputField;