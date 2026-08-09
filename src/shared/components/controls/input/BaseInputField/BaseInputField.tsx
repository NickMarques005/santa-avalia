import { forwardRef } from "react";
import { BaseInputFieldProps } from "./types";
import styles from "./BaseInputField.module.scss";
import clsx from "clsx";

const BaseInputField = forwardRef<HTMLInputElement, BaseInputFieldProps>(
  (
    {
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
      fontSize = "md",
      inputClassName,
      ...rest
    },
    ref,
  ) => {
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
            ref={ref}
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className={clsx(
              styles.input,
              styles[`fontSize-${fontSize}`],
              inputClassName,
            )}
            {...rest}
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
  },
);

BaseInputField.displayName = "BaseInputField";

export default BaseInputField;
