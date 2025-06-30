import BaseIcon from "@/shared/components/icon/BaseIcon";
import { BaseInputFieldProps } from "./types";
import styles from "./BaseInputField.module.scss";
import clsx from "clsx";

const BaseInputField = ({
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
  variant = "default",
  onIconLeftPress,
  onIconRightPress,
  onBlur,
  theme = "default"
}: BaseInputFieldProps) => {

  return (
    <div
      className={clsx(styles.container,
        {
          [styles.disabled]: disabled,
        },
        styles[variant],
        theme && styles[`theme-${theme}`]
      )}
    >
      {iconLeftName && (
        <div
          className={clsx(styles.iconContainer, {
            [styles.pressable]: !!onIconLeftPress,
          })}
          onClick={onIconLeftPress}
        >
          <BaseIcon name={iconLeftName} size={iconSize} color={iconColor} />
          <div className={styles.divider} />
        </div>
      )}

      <div className={styles.inputContainer}>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={clsx(styles.input, {
          })}
        />
      </div>

      {iconRightName && (
        <div
          className={clsx(styles.iconContainer, {
            [styles.pressable]: !!onIconRightPress,
          })}
          onClick={onIconRightPress}
        >
          <BaseIcon name={iconRightName} size={iconSize} color={iconColor} />
        </div>
      )}
    </div>
  );
};

export default BaseInputField;
