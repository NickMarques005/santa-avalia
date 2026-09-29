import React, { InputHTMLAttributes, KeyboardEvent } from "react";
import clsx from "clsx";
import styles from "./SearchButtonInputField.module.scss";
import { SearchButtonInputFieldProps } from "./types";
import { LuSearch, LuX } from "react-icons/lu";

const SearchButtonInputField: React.FC<SearchButtonInputFieldProps> = (
  props,
) => {
  const {
    value,
    onChange,
    placeholder = "Buscar...",
    iconSize = 18,
    iconColor = "#fff",
    onSearch,
    onClear,
    buttonLabel,
    buttonIcon: ButtonIcon = LuSearch,
    buttonAriaLabel = "Pesquisar",
    buttonType = "button",
    disabled = false,
    variant = "filled",
    inputSize = "md",
    className,
    buttonClassName,
    ...inputRest
  } = props;
  const appliedSize = inputSize;
  const hasValue = value && value.length > 0;

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearch?.();
    }
  };

  const handleClear = () => {
    onChange("");
    onClear?.();
  };

  return (
    <div
      className={clsx(
        styles.wrapper,
        styles[variant],
        styles[appliedSize],
        className,
      )}
    >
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

        {/* Clear button - aparece apenas quando há valor */}
        {hasValue && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClear}
            aria-label="Limpar busca"
          >
            <LuX size={16} color="currentColor" />
          </button>
        )}
      </div>

      <button
        type={buttonType}
        className={clsx(
          styles.searchButton,
          { [styles.disabled]: disabled },
          buttonClassName,
        )}
        onClick={() => !disabled && onSearch?.()}
        aria-label={buttonAriaLabel}
        disabled={disabled}
      >
        {buttonLabel ? (
          <span className={styles.buttonLabel}>{buttonLabel}</span>
        ) : (
          ButtonIcon && <ButtonIcon size={iconSize} color={iconColor} />
        )}
      </button>
    </div>
  );
};

export default SearchButtonInputField;
