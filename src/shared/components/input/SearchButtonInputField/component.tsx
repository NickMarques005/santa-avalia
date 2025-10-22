// src/shared/components/input/SearchButtonInputField.tsx
import React, { InputHTMLAttributes, KeyboardEvent } from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./SearchButtonInputField.module.scss";
import { SearchButtonInputFieldProps } from "./types";

const SearchButtonInputField: React.FC<SearchButtonInputFieldProps> = (props) => {
  const {
    value,
    onChange,
    placeholder = "Buscar...",
    iconSize = 18,
    iconColor = "#fff",
    onSearch,
    buttonLabel,
    buttonIconName = "LuSearch",
    buttonAriaLabel = "Pesquisar",
    buttonType = "button",
    disabled = false,
    variant = "filled",
    inputSize = "md",
    className,
    ...inputRest
  } = props;

  const appliedSize = inputSize;

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearch?.();
    }
  };

  return (
    <div className={clsx(styles.wrapper, styles[variant], styles[appliedSize], className)}>
      <div className={styles.inputWrap}>
        <input
          className={styles.input}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label={placeholder}
          {...(inputRest as InputHTMLAttributes<HTMLInputElement>)}
        />
      </div>

      <button
        type={buttonType}
        className={clsx(styles.searchButton, { [styles.disabled]: disabled })}
        onClick={() => !disabled && onSearch?.()}
        aria-label={buttonAriaLabel}
        disabled={disabled}
      >
        {buttonLabel ? (
          <span className={styles.buttonLabel}>{buttonLabel}</span>
        ) : (
          <BaseIcon name={buttonIconName} size={iconSize} color={iconColor} />
        )}
      </button>
    </div>
  );
};

export default SearchButtonInputField;