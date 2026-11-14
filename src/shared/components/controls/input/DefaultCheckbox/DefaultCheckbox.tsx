import React from "react";
import clsx from "clsx";
import { ImCheckmark } from "react-icons/im";
import styles from "./DefaultCheckbox.module.scss";
import { DefaultCheckboxProps } from "./types";

const DefaultCheckbox: React.FC<DefaultCheckboxProps> = ({
  id,
  checked = false,
  disabled = false,
  readOnly = false,
  color = "#1a73e8",
  size = 24,
  onChange,
  className,
  name,
  value,
  ariaLabel
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled && !readOnly) {
      onChange?.(e.target.checked);
    }
  };

  // O checkbox costuma ficar dentro de cards/linhas clicáveis: o clique nele não pode disparar o onClick do pai.
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <label
      className={clsx(
        styles.checkbox,
        (disabled || readOnly) && styles.disabled,
        readOnly && styles.readOnly,
        className,
      )}
      style={
        {
          '--checkbox-size': `${size}px`,
          '--checkbox-color': color,
          '--checkbox-radius': `${Math.max(2, Math.round(size * 0.2))}px`,
        } as React.CSSProperties
      }
      onClick={handleClick}
    >
      {/* O input nativo cobre a caixa inteira (invisível): teclado, foco e leitor de tela seguem nativos. */}
      <input
        aria-label={ariaLabel}
        id={id}
        type="checkbox"
        className={styles.input}
        checked={checked}
        disabled={disabled || readOnly}
        onChange={handleChange}
        name={name}
        value={value}
      />
      {/* Estado visual vem do próprio `:checked` do input (CSS) — nunca dessincroniza do valor real. */}
      <span className={styles.box} aria-hidden="true">
        <ImCheckmark  className={styles.icon} />
      </span>
    </label>
  );
};

export default DefaultCheckbox;
