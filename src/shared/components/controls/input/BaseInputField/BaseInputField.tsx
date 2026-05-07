import { BaseInputFieldProps } from "./types";
import styles from "./BaseInputField.module.scss";
import clsx from "clsx";

const BaseInputField = ({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  iconSize = 20,
  iconColor = "currentColor",
  disabled = false,
  onLeftIconPress,
  onRightIconPress,
  onBlur,
}: BaseInputFieldProps) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const form = (e.target as HTMLElement).closest("form");
      if (!form) return;
      const inputs = Array.from(
        form.querySelectorAll<HTMLElement>(
          "input:not([disabled]), select:not([disabled]), textarea:not([disabled])",
        ),
      );
      const index = inputs.indexOf(e.target as HTMLElement);
      const next = inputs[index + 1];
      if (next) next.focus();
    }
  };

  return (
    <div
      className={clsx(styles.container, {
        [styles.disabled]: disabled,
      })}
    >
      {LeftIcon && (
        <div
          className={clsx(styles.iconContainer, {
            [styles.pressable]: !!onLeftIconPress,
          })}
          onClick={onLeftIconPress}
        >
          <LeftIcon size={iconSize} color={iconColor} />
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
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={styles.input}
        />
      </div>

      {RightIcon && (
        <div
          className={clsx(styles.iconContainer, {
            [styles.pressable]: !!onRightIconPress,
          })}
          onClick={onRightIconPress}
        >
          <RightIcon size={iconSize} color={iconColor} />
        </div>
      )}
    </div>
  );
};

export default BaseInputField;
