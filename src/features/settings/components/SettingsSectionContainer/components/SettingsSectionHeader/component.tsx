// SettingsSectionHeader.tsx
import { FC } from "react";
import styles from "./SettingsSectionHeader.module.scss";
import { SettingsSectionHeaderProps } from "./types";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import clsx from "clsx";

const SettingsSectionHeader: FC<SettingsSectionHeaderProps> = ({
  title,
  description,
  icon,
  className,
  variant = "default",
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
            <SecondaryButton
              text={toggleLabel}
              onClick={onToggleClick}
              disabled={disabled}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsSectionHeader;
