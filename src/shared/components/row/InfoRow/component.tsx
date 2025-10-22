import React from "react";
import clsx from "clsx";
import type { InfoRowProps } from "./types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./InfoRow.module.scss";

const VARIANT_COLORS: Record<string, string> = {
  default: "#666666",
  wine: "#7c0b12",      // vermelho vinho escuro
  success: "#065f46",   // verde escuro
  muted: "#9ca3af",     // cinza claro
};

const InfoRow: React.FC<InfoRowProps> = ({
  title,
  subtitle,
  icon,
  iconSize = 18,
  iconContainer = true,
  iconVariant = "default",
  rowContent,
  className,
  ariaLabel,
  compact = false,
}) => {
  const variantColor = VARIANT_COLORS[iconVariant] ?? VARIANT_COLORS.default;

  const renderIconNode = (): React.ReactNode => {
    if (!icon) return null;

    // se for string -> usamos BaseIcon (nome)
    if (typeof icon === "string") {
      return <BaseIcon name={icon} size={iconSize} color={variantColor} ariaLabel={title} />;
    }

    // se já for um elemento React -> clone e injeta props
    if (React.isValidElement(icon)) {
      const el = icon as React.ReactElement<any>;
      try {
        return React.cloneElement(el, { size: iconSize, color: variantColor });
      } catch {
        return icon;
      }
    }

    return icon;
  };

  const iconContainerClass = clsx(
    styles.iconContainer,
    iconVariant && styles[`iconVariant_${iconVariant}`]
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