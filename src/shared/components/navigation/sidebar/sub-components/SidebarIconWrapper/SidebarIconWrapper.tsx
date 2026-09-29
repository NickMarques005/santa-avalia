import React from "react";
import clsx from "clsx";
import styles from "./SidebarIconWrapper.module.scss";
import { SidebarIconWrapperProps } from "./types";

const SidebarIconWrapper: React.FC<SidebarIconWrapperProps> = ({
  item,
  isActive = false,
  color = "rgba(250, 250, 250, 0.6)",
  activeColor = "#ffffff",
  size = 18,
  badge,
  className = "",
  variant = "default",
}) => {
  const Icon =
    isActive && item.iconActive ? item.iconActive : (item.icon ?? "");
  const renderBadge = () => {
    if (!badge) return null;
    return <div className={styles.badgeContainer}>{badge}</div>;
  };
  return (
    <div className={clsx(styles.wrapper, className)}>
      {variant === "live" && (
        <div className={styles.caustics} aria-hidden>
          <span className={styles.causticsLayer} />
          <span className={styles.causticsLayer} />
        </div>
      )}
      {Icon && (
        <Icon
          color={isActive ? activeColor : color}
          size={size}
          className={variant === "live" ? styles.iconOverCaustics : undefined}
        />
      )}
      {renderBadge()}
    </div>
  );
};

export default SidebarIconWrapper;
