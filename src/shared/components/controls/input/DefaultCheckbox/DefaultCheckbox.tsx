import React from "react";
import clsx from "clsx";
import styles from "./DefaultCheckbox.module.scss";
import { DefaultCheckboxProps } from "./types";

const DefaultCheckbox: React.FC<DefaultCheckboxProps> = ({
  id,
  checked = false,
  disabled = false,
  color = "#1a73e8",
  size = 20,
  onChange,
  className,
  name,
  value,
  ariaLabel
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      onChange?.(e.target.checked);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <label
      className={clsx(
        styles.checkboxContainer,
        disabled && styles.disabled,
        className
      )}
      style={
        {
          width: size,
          height: size,
          '--checkbox-color': color,
        } as React.CSSProperties
      }
      onClick={handleClick}
    >
      <input
        aria-label={ariaLabel}
        id={id}
        type="checkbox"
        className={styles.checkboxInput}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        name={name}
        value={value}
      />
      <span
        className={clsx(styles.checkboxCustom, checked && styles.checked)}
        style={{
          width: size,
          height: size,
        }}
      >
        <svg
          className={styles.checkIcon}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: size * 0.7,
            height: size * 0.7,
          }}
        >
          <path
            d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
            fill="white"
            className={styles.checkPath}
          />
        </svg>
      </span>
    </label>
  );
};

export default DefaultCheckbox;