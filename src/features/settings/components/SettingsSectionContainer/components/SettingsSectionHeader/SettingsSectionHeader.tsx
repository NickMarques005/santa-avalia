import Button from "@/shared/components/controls/toggle/button/Button";
// SettingsSectionHeader.tsx
import { FC } from "react";
import styles from "./SettingsSectionHeader.module.scss";
import { SettingsSectionHeaderProps } from "./types";
import clsx from "clsx";

const SettingsSectionHeader: FC<SettingsSectionHeaderProps> = ({
  title,
  description,
  icon,
  className,
  variant = "default",
  toggleVariant = "filled",
  hasToggleAction = false,
  toggleLabel,
  onToggleClick,
  disabled = false
}) => {
  return (
    <div className={clsx(styles.header, styles[variant], disabled && styles["disabled"], className)}>
      <div className={styles.contentRow}>
        <div className={styles.left}>
          <div className={styles.titleRow}>
            {icon && (
              <div className={clsx(styles.iconWrapper, styles[variant])}>
                <span className={clsx(styles.icon, styles[variant])}>{icon}</span>
              </div>
            )}
            <h3 className={clsx(styles.title, styles[variant])}>{title}</h3>
          </div>
          {description && (
            <p className={clsx(styles.description, styles[variant])}>
              {description}
            </p>
          )}
        </div>

        {hasToggleAction && toggleLabel && (
          <div className={styles.right}>
            <Button
              variant={toggleVariant}
              onClick={onToggleClick}
              disabled={disabled}
            >
              {toggleLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsSectionHeader;
