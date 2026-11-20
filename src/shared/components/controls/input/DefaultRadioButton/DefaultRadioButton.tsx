import React from "react";
import clsx from "clsx";
import styles from "./DefaultRadioButton.module.scss";
import { DefaultRadioButtonProps } from "./types";

const DefaultRadioButton: React.FC<DefaultRadioButtonProps> = ({
  id,
  name,
  value,
  checked = false,
  disabled = false,
  readOnly = false,
  color = "#1a73e8",
  size = 20,
  onChange,
  onUncheck,
  className,
  ariaLabel = "Escolha uma opção",
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled && !readOnly) {
      onChange?.(e.target.checked);
    }
  };

  // Radio nativo não desmarca: clicar no já marcado não dispara change. `checked` (prop) ainda é o estado de antes do clique.
  const handleClick = () => {
    if (checked && !disabled && !readOnly) onUncheck?.();
  };

  return (
    <label
      className={clsx(
        styles.radioContainer,
        (disabled || readOnly) && styles.disabled,
        readOnly && styles.readOnly,
        className,
      )}
      style={{
        width: size,
        height: size,
        "--radio-color": color,
      } as React.CSSProperties}
    >
      <input
        id={id}
        aria-label={ariaLabel}
        type="radio"
        className={styles.radioInput}
        checked={checked}
        disabled={disabled || readOnly}
        onChange={handleChange}
        onClick={handleClick}
        name={name}
        value={value}
      />

      <span
        className={clsx(styles.radioCustom, checked && styles.checked)}
        style={{
          width: size,
          height: size,
          borderColor: checked ? color : undefined,
        }}
      >
        <span
          className={styles.radioInner}
          style={{
            width: size * 0.5,
            height: size * 0.5,
            backgroundColor: color,
          }}
        />
      </span>
    </label>
  );
};

export default DefaultRadioButton;