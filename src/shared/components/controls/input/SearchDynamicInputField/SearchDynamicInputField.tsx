import React, { InputHTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./SearchDynamicInputField.module.scss";
import { SearchDynanimcInputFieldProps } from "./types";
import { LuSearch, LuX } from "react-icons/lu";

const SearchDynamicInputField: React.FC<SearchDynanimcInputFieldProps> = (
  props,
) => {
  const {
    value,
    onChange,
    placeholder = "Buscar...",
    iconSize = 18,
    variant = "default",
    iconColor = variant === "dark" ? "rgba(255, 255, 255, 0.6)" : "#888",
    inputSize = "md",
    className,
    showClear = true,
    clearButtonAriaLabel = "Limpar busca",
    endAdornment,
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
        className,
      )}
      data-variant={variant}
      role="search"
    >
      <div className={styles.iconWrap} aria-hidden>
        <LuSearch size={iconSize} color={iconColor} />
      </div>

      <input
        className={styles.input}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...(rest as InputHTMLAttributes<HTMLInputElement>)}
      />

      {!value && endAdornment}

      {showClear && value && (
        <button
          type="button"
          className={styles.clearButton}
          aria-label={clearButtonAriaLabel}
          onClick={handleClear}
        >
          <LuX size={14} color="currentColor" />
        </button>
      )}
    </div>
  );
};
export default SearchDynamicInputField;
