import React from "react";
import clsx from "clsx";
import type { InfoRowProps } from "./types";
import styles from "./InfoRow.module.scss";

const VARIANT_COLORS: Record<string, string> = {
  default: "#666666",
  wine: "#7c0b12",
  // vermelho vinho escuro
  success: "#065f46",
  // verde escuro
  muted: "#9ca3af", // cinza claro
};

const InfoRow: React.FC<InfoRowProps> = ({
  title,
  subtitle,
  icon: Icon,
  iconSize = 18,
  iconContainer = true,
  iconVariant = "default",
  rowContent,
  className,
  ariaLabel,
  compact = false,
}) => {
  const variantColor = VARIANT_COLORS[iconVariant] ?? VARIANT_COLORS.default;
  const renderIconNode = () => {
    if (!Icon) return null;

    return <Icon size={iconSize} color={variantColor} />;
  };
  const iconContainerClass = clsx(
    styles.iconContainer,
    iconVariant && styles[`iconVariant_${iconVariant}`],
  );
  return (
    <div
      className={clsx(styles.row, compact && styles.compact, className)}
      role="group"
      aria-label={ariaLabel ?? title}
    >
      <div className={styles.rowLeft}>
        <div className={styles.rowTitle}>
          {iconContainer ? (
            <div className={iconContainerClass} aria-hidden>
              {renderIconNode()}
            </div>
          ) : (
            renderIconNode()
          )}

          <span className={styles.titleText}>{title}</span>
        </div>

        {subtitle && <div className={styles.rowSubtitle}>{subtitle}</div>}
      </div>

      <div className={styles.rowRight}>{rowContent}</div>
    </div>
  );
};
export default InfoRow;
