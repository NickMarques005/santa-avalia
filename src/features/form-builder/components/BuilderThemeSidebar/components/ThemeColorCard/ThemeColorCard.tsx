import React from "react";
import clsx from "clsx";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import styles from "./ThemeColorCard.module.scss";
import { ThemeColorCardProps } from "./types";

const ThemeColorCard: React.FC<ThemeColorCardProps> = ({
  color,
  label,
  isSelected,
  onSelect,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect?.();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className={clsx(
        styles.card,
        "theme-color-card", // Classe global base
        isSelected && `selected--${color}`, // Classe global de seleção
      )}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      aria-pressed={isSelected}
      aria-label={`Selecionar tema ${label}`}
    >
      <div
        className={clsx(
          styles.preview,
          `theme-color-preview--${color}`, // Classe global de preview
        )}
      >
        <div className={styles.miniForm}>
          <div className={clsx(styles.miniHeader, "theme-mini-header")} />
          <div className={styles.miniContent}>
            <div className={styles.miniLine} />
            <div className={styles.miniLine} />
            <div className={styles.miniLine} />
          </div>
          <div className={clsx(styles.miniButton, "theme-mini-button")} />
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.radioWrapper}>
          <DefaultRadioButton
            id={`theme-${color}`}
            checked={Boolean(isSelected)}
            onChange={(checked) => {
              if (checked) onSelect?.();
            }}
            size={18}
            color="#999"
          />
          <span className={styles.label}>{label}</span>
        </div>
      </div>
    </div>
  );
};

export default ThemeColorCard;
