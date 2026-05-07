import React, { KeyboardEvent } from "react";
import clsx from "clsx";
import styles from "./HighlightedSearchInput.module.scss";
import { HighlightedSearchInputProps } from "./types";
import { LuArrowRight, LuSearch, LuX } from "react-icons/lu";
const HighlightedSearchInput: React.FC<HighlightedSearchInputProps> = ({
  value,
  onChange,
  onSearch,
  placeholder = "Pesquisar...",
  buttonLabel = "Pesquisar",
  variant = "glass",
  inputSize = "lg",
  disabled = false,
  autoFocus = false,
  className,
  buttonType = "submit"
}) => {
  const hasValue = value.length > 0;
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearch?.(value);
    }
  };
  const handleClear = () => {
    onChange("");
  };
  const handleButtonClick = () => {
    if (!disabled) onSearch?.(value);
  };
  return <div className={clsx(styles.wrapper, styles[variant], styles[inputSize], {
    [styles.disabled]: disabled
  }, className)} role="search">
      {/* Ícone de busca */}
      <div className={styles.iconWrap} aria-hidden>
        <LuSearch size={20} color="currentColor" />
      </div>

      {/* Input */}
      <input className={styles.input} type="text" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} onKeyDown={handleKeyDown} disabled={disabled} autoFocus={autoFocus} aria-label={placeholder} />

      {/* Botão clear */}
      {hasValue && <button type="button" className={styles.clearBtn} onClick={handleClear} aria-label="Limpar busca" tabIndex={0}>
          <LuX color={"currentColor"} size={14} />
        </button>}

      {/* Separador */}
      <div className={styles.separator} aria-hidden />

      {/* Botão de submit */}
      <button type={buttonType} className={styles.searchBtn} onClick={handleButtonClick} disabled={disabled} aria-label={buttonLabel}>
        <span className={styles.searchBtnLabel}>{buttonLabel}</span>
        <LuArrowRight color={"currentColor"} size={18} />
      </button>
    </div>;
};
export default HighlightedSearchInput;