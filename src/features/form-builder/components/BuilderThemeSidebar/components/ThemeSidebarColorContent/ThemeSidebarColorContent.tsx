import React from "react";
import clsx from "clsx";
import styles from "./ThemeSidebarColorContent.module.scss";
import { FORM_THEME_COLOR_LABELS } from "../../constants/form-theme-colors.labels";
import ThemeColorCard from "../ThemeColorCard";
import { ThemeSidebarColorContentProps } from "./types";

const ThemeSidebarColorContent: React.FC<ThemeSidebarColorContentProps> = ({
  selectedColor,
  onColorSelect,
  compact = false,
  itemsPerRow = 2,
  minItemGridWidth = compact ? 80 : 140,
}) => {
  return (
    <div className={clsx(styles.content, compact && styles.contentCompact)}>
      {!compact && (
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Cores do Tema</h4>
        </div>
      )}

      <div
        className={clsx(styles.colorGrid, compact && styles.colorGridCompact)}
        style={{
          "--items-per-row": itemsPerRow,
          "--min-item-width": `${minItemGridWidth}px`,
        } as React.CSSProperties}
      >
        {FORM_THEME_COLOR_LABELS.map(({ color, label }) => (
          <ThemeColorCard
            key={color}
            color={color}
            label={label}
            isSelected={selectedColor === color}
            onSelect={() => onColorSelect(color)}
            compact={compact}
          />
        ))}
      </div>
    </div>
  );
};

export default ThemeSidebarColorContent;
