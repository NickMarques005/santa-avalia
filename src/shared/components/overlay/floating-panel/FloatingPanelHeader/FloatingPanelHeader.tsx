import React from "react";
import clsx from "clsx";
import styles from "./FloatingPanelHeader.module.scss";
import CloseButton from "@/shared/components/controls/toggle/button/CloseButton";
import UnsavedBadge from "@/shared/components/primitives/badge/UnsavedBadge";
import { FloatingPanelHeaderProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const FloatingPanelHeader: React.FC<FloatingPanelHeaderProps> = ({
  title,
  subtitle,
  onClose,
  hasUnsavedChanges = false,
  metaInfo,
  badge,
  className,
  actionsDisabled = false,
  closeComponent,
  icon: Icon,
  iconSize,
  iconColor = "#555",
  closeButtonVariant = "glass",
  size = "md",
}) => {
  const { isMobileLargeDown } = useResponsive();
  const resolvedIconSize = iconSize ?? (size === "sm" ? 18 : 22);

  return (
    <header className={clsx(styles.header, styles[`size-${size}`], className)}>
      <div className={styles.headerTop}>
        <div className={styles.titleRow}>
          {Icon && <Icon size={resolvedIconSize} color={iconColor} />}
          <div className={styles.headerTitleContainer}>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        </div>

        {closeComponent ?? (
          <CloseButton
            variant={closeButtonVariant}
            size={isMobileLargeDown ? "md" : "lg"}
            iconSize={24}
            onClick={onClose}
            disabled={actionsDisabled}
          />
        )}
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
