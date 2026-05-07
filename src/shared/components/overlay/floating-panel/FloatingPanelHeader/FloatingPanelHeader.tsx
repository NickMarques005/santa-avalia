import React from "react";
import clsx from "clsx";
import styles from "./FloatingPanelHeader.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import UnsavedBadge from "@/shared/components/primitives/badge/UnsavedBadge";
import { FloatingPanelHeaderProps } from "./types";
import { LuX } from "react-icons/lu";

const FloatingPanelHeader: React.FC<FloatingPanelHeaderProps> = ({
  title,
  subtitle,
  onClose,
  hasUnsavedChanges = false,
  metaInfo,
  badge,
  className,
  actionsDisabled = false,
}) => {
  return (
    <header className={clsx(styles.header, className)}>
      <div className={styles.headerTop}>
        <div className={styles.headerTitleContainer}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <IconToggleButton
          icon={LuX}
          iconSize={20}
          ariaLabel="Fechar"
          variant="filled"
          size="md"
          onClick={onClose}
          disabled={actionsDisabled}
        />
      </div>

      {metaInfo && (
        <div className={styles.metaInfo}>
          {metaInfo.icon && metaInfo.icon && (
            <metaInfo.icon size={16} color="#6b7280" />
          )}
          <span className={styles.metaLabel}>{metaInfo.label}</span>
          {hasUnsavedChanges && <UnsavedBadge />}
        </div>
      )}

      {badge && (
        <div className={clsx(styles.badge, "theme-badge-soft")}>
          <span className={styles.badgeLabel}>{badge.label}</span>
          <span className={styles.badgeValue}>{badge.value}</span>
        </div>
      )}
    </header>
  );
};

export default FloatingPanelHeader;
