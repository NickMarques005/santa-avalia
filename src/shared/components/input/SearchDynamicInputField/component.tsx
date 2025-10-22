// src/shared/components/input/SearchDynamicInputField.tsx
import React, { InputHTMLAttributes } from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./SearchDynamicInputField.module.scss";
import { SearchDynanimcInputFieldProps } from "./types";

const SearchDynamicInputField: React.FC<SearchDynanimcInputFieldProps> = (props) => {
  const {
    value,
    onChange,
    placeholder = "Buscar...",
    iconSize = 18,
    iconColor = "#888",
    variant = "default",
    inputSize = "md",
    className,
    showClear = true,
    clearButtonAriaLabel = "Limpar busca",
    ...rest
  } = props;

  const appliedSize = inputSize;

  const handleClear = () => onChange("");

  return (
    <div
      className={clsx(
        styles.container,
        styles[variant],
        styles[appliedSize],
        className
      )}
      data-variant={variant}
      role="search"
    >
      <div className={styles.iconWrap} aria-hidden>
        <BaseIcon name="LuSearch" size={iconSize} color={iconColor} />
      </div>

      <input
        className={styles.input}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...(rest as InputHTMLAttributes<HTMLInputElement>)}
      />

      {showClear && value && (
        <button
          type="button"
          className={styles.clearButton}
          aria-label={clearButtonAriaLabel}
          onClick={handleClear}
        >
          <BaseIcon name="FaTimes" size={14} color="#999" />
        </button>
      )}
    </div>
  );
};

export default SearchDynamicInputField;