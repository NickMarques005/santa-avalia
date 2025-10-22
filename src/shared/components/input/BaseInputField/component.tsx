import BaseIcon from "@/shared/components/icon/BaseIcon";
import { BaseInputFieldProps } from "./types";
import styles from "./BaseInputField.module.scss";
import clsx from "clsx";

const BaseInputField: React.FC<BaseInputFieldProps> = ({
  id,
  type = "text",
  iconLeftName,
  iconRightName,
  iconSize = 20,
  iconColor = "#444",
  disabled = false,
  onIconLeftPress,
  onIconRightPress,
  className,
  ...props // props de input nativo
}) => {
  return (
    <div className={clsx(styles.container, { [styles.disabled]: disabled }, className)}>
      {iconLeftName && (
        <div
          className={clsx(styles.iconContainer, { [styles.pressable]: !!onIconLeftPress })}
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
          disabled={disabled}
          className={styles.input}
          {...props}
        />
      </div>

      {iconRightName && (
        <div
          className={clsx(styles.iconContainer, { [styles.pressable]: !!onIconRightPress })}
          onClick={onIconRightPress}
        >
          <BaseIcon name={iconRightName} size={iconSize} color={iconColor} />
        </div>
      )}
    </div>
  );
};

export default BaseInputField;