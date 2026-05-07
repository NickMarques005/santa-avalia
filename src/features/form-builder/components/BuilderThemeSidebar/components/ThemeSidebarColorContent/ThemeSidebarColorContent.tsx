import React from "react";
import styles from "./ThemeSidebarColorContent.module.scss";
import { FORM_THEME_COLOR_LABELS } from "../../constants/form-theme-colors.labels";
import ThemeColorCard from "../ThemeColorCard";
import { ThemeSidebarColorContentProps } from "./types";

const ThemeSidebarColorContent: React.FC<ThemeSidebarColorContentProps> = ({
  selectedColor,
  onColorSelect,
}) => {
  return (
    <div className={styles.content}>
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Cores do Tema</h4>
      </div>

      <div className={styles.colorGrid}>
        {FORM_THEME_COLOR_LABELS.map(({ color, label }) => (
          <ThemeColorCard
            key={color}
            color={color}
            label={label}
            isSelected={selectedColor === color}
            onSelect={() => onColorSelect(color)}
          />
        ))}
      </div>
    </div>
  );
};

export default ThemeSidebarColorContent;
