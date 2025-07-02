import { FormInputFieldProps } from "./types";
import styles from "./FormInputField.module.scss";
import BaseInputField from "../BaseInputField";
import clsx from "clsx";

const FormInputField = ({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  errorMessage,
  errorMessageColor = "default",
  iconLeftName,
  iconRightName,
  iconSize,
  iconColor,
  disabled,
  variant,
  theme,
  onIconLeftPress,
  onIconRightPress,
  onBlur,
  showTitle = false,
  titleColor = "default",
  title,
}: FormInputFieldProps) => {

  return (
    <div className={styles.container}>

      {showTitle && title && (
        <label htmlFor={id} className={clsx(styles.title, styles[titleColor])}>
          {title}
        </label>
      )}

      <BaseInputField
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
        theme={theme}
        onIconLeftPress={onIconLeftPress}
        onIconRightPress={onIconRightPress}
        onBlur={onBlur}
      />
      {errorMessage && (
        <span
          className={clsx(
            styles.errorMessage,
            errorMessageColor && styles[errorMessageColor]
          )}
        >
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default FormInputField;